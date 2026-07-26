#!/usr/bin/env python3
"""
ReelPulse Data Analysis Example

Load exported JSON data and generate insights on attention retention.
Requires: pandas, matplotlib, numpy

Usage:
    python ANALYSIS_EXAMPLE.py study-data.json
"""

import json
import sys
import pandas as pd
import numpy as np
from datetime import datetime

def load_data(filepath):
    """Load exported JSON data."""
    with open(filepath, 'r') as f:
        data = json.load(f)
    return data


def flatten_data(data):
    """
    Flatten nested JSON into rows for analysis.
    Each row = one video view by one participant.
    """
    rows = []
    
    for session_record in data:
        session = session_record['session']
        events = session_record['events']
        survey = session_record['survey']
        
        for event in events:
            row = {
                'session_id': session['id'],
                'video_order': event['videoOrder'],
                'video_type': 'ad' if 'type' in event else 'organic',  # You'd need to join videos table
                'dwell_ms': event['dwellMs'],
                'watched_ms': event['watchedMs'],
                'pct_watched': event['maxPctWatched'],
                'plays': event['playCount'],
                'pauses': event['pauseCount'],
                'replays': event['replayCount'],
                'mutes': event['muteToggleCount'],
                'exit_reason': event['exitReason'],
                'completed': event['exitReason'] == 'completed',
                'skipped': event['exitReason'] == 'skipped',
            }
            
            # Add survey data if available
            if survey:
                row['survey_data'] = json.dumps(survey)
            
            rows.append(row)
    
    return pd.DataFrame(rows)


def analyze(df):
    """Generate summary statistics and retention metrics."""
    
    print("\n" + "="*60)
    print("ReelPulse Analysis")
    print("="*60)
    
    print(f"\nTotal video views: {len(df)}")
    print(f"Total sessions: {df['session_id'].nunique()}")
    print(f"Total videos watched: {df['video_type'].nunique()}")
    
    # Completion rate
    completion_rate = (df['completed'].sum() / len(df)) * 100
    print(f"\nCompletion rate: {completion_rate:.1f}%")
    print(f"Skip rate: {(df['skipped'].sum() / len(df)) * 100:.1f}%")
    
    # Watch time stats
    print(f"\nWatch time (seconds):")
    print(f"  Mean: {df['watched_ms'].mean() / 1000:.1f}s")
    print(f"  Median: {df['watched_ms'].median() / 1000:.1f}s")
    print(f"  Std Dev: {df['watched_ms'].std() / 1000:.1f}s")
    
    # Max watched %
    print(f"\nMax % watched:")
    print(f"  Mean: {df['pct_watched'].mean():.1f}%")
    print(f"  Median: {df['pct_watched'].median():.1f}%")
    
    # User interactions
    print(f"\nUser interactions (mean per video):")
    print(f"  Plays: {df['plays'].mean():.2f}")
    print(f"  Pauses: {df['pauses'].mean():.2f}")
    print(f"  Replays: {df['replays'].mean():.2f}")
    print(f"  Mutes: {df['mutes'].mean():.2f}")
    
    # By video position (intro drop-off)
    print(f"\nCompletion by video position:")
    by_order = df.groupby('video_order')['completed'].agg(['sum', 'count'])
    by_order['completion_rate'] = (by_order['sum'] / by_order['count']) * 100
    print(by_order[['completion_rate']])
    
    # Exit reasons distribution
    print(f"\nExit reasons:")
    print(df['exit_reason'].value_counts())
    
    return df


def plot_retention_curve(df, output_file='retention_curve.png'):
    """Generate retention curve (% completing each video position)."""
    try:
        import matplotlib.pyplot as plt
    except ImportError:
        print("Matplotlib not installed, skipping plot.")
        return
    
    completion_by_position = df.groupby('video_order')['completed'].mean() * 100
    
    plt.figure(figsize=(10, 6))
    plt.plot(completion_by_position.index, completion_by_position.values, marker='o', linewidth=2)
    plt.xlabel('Video Position')
    plt.ylabel('Completion Rate (%)')
    plt.title('Attention Retention Curve')
    plt.grid(True, alpha=0.3)
    plt.ylim([0, 105])
    plt.tight_layout()
    plt.savefig(output_file, dpi=150)
    print(f"\n✓ Retention curve saved to {output_file}")


def export_csv(df, output_file='reelpulse_analysis.csv'):
    """Export flattened data to CSV for Excel analysis."""
    df.to_csv(output_file, index=False)
    print(f"✓ CSV export saved to {output_file}")


if __name__ == '__main__':
    if len(sys.argv) < 2:
        print("Usage: python ANALYSIS_EXAMPLE.py <data.json>")
        sys.exit(1)
    
    filepath = sys.argv[1]
    print(f"Loading data from {filepath}...")
    
    try:
        raw_data = load_data(filepath)
        df = flatten_data(raw_data)
        
        # Run analysis
        analyze(df)
        
        # Generate plots
        plot_retention_curve(df)
        
        # Export to CSV
        export_csv(df)
        
        print("\n✓ Analysis complete!")
        
    except FileNotFoundError:
        print(f"Error: File '{filepath}' not found")
        sys.exit(1)
    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)
