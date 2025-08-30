// Dashboard functionality
class EchoheartDashboard {
    constructor() {
        this.init();
        this.startDataRefresh();
    }

    init() {
        this.loadBotStatus();
        this.setupEventListeners();
        this.updateUptime();
        this.loadActivityLog();
    }

    // Setup event listeners
    setupEventListeners() {
        // Bot settings form
        const botSettingsForm = document.getElementById('botSettingsForm');
        if (botSettingsForm) {
            botSettingsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.updateBotSettings();
            });
        }
    }

    // Load current bot status
    async loadBotStatus() {
        try {
            const response = await fetch('/api/status');
            const data = await response.json();
            
            this.updateStatusDisplay(data);
            this.updateStats(data);
        } catch (error) {
            console.error('Failed to load bot status:', error);
            this.updateStatusDisplay({ bot_status: 'disconnected' });
        }
    }

    // Update status display
    updateStatusDisplay(data) {
        const statusDot = document.getElementById('statusDot');
        const statusText = document.getElementById('statusText');
        
        if (data.bot_status === 'connected') {
            statusDot.className = 'status-dot online';
            statusText.textContent = 'Online';
        } else {
            statusDot.className = 'status-dot offline';
            statusText.textContent = 'Offline';
        }
    }

    // Update statistics cards
    updateStats(data) {
        const serverCount = document.getElementById('serverCount');
        const userCount = document.getElementById('userCount');
        const uptimeDisplay = document.getElementById('uptimeDisplay');

        if (serverCount) serverCount.textContent = data.servers || 0;
        if (userCount) userCount.textContent = data.users || 0;
        if (uptimeDisplay) uptimeDisplay.textContent = this.formatUptime(data.uptime || 0);
    }

    // Format uptime display
    formatUptime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);
        
        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        } else if (minutes > 0) {
            return `${minutes}m ${secs}s`;
        } else {
            return `${secs}s`;
        }
    }

    // Update uptime periodically
    updateUptime() {
        setInterval(() => {
            this.loadBotStatus();
        }, 30000); // Update every 30 seconds
    }

    // Update bot settings
    async updateBotSettings() {
        const form = document.getElementById('botSettingsForm');
        const formData = new FormData(form);
        
        const settings = {
            status: formData.get('status'),
            activity: formData.get('activity'),
            activityType: parseInt(formData.get('activityType'))
        };

        try {
            const response = await fetch('/api/settings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(settings)
            });

            if (response.ok) {
                this.showNotification('Settings updated successfully!', 'success');
                this.addActivity('Bot settings updated');
            } else {
                this.showNotification('Failed to update settings', 'error');
            }
        } catch (error) {
            console.error('Failed to update settings:', error);
            this.showNotification('Failed to update settings', 'error');
        }
    }

    // Load activity log
    loadActivityLog() {
        // This will be populated by real bot events in a production setup
        this.addActivity('Dashboard loaded');
    }

    // Add activity to log
    addActivity(message) {
        const activityLog = document.getElementById('activityLog');
        if (!activityLog) return;

        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        
        const timestamp = new Date().toLocaleTimeString();
        activityItem.innerHTML = `
            <span class="timestamp">${timestamp}</span>
            <span class="activity-text">${message}</span>
        `;

        // Add to top of log
        activityLog.insertBefore(activityItem, activityLog.firstChild);

        // Keep only last 10 items
        const items = activityLog.querySelectorAll('.activity-item');
        if (items.length > 10) {
            items[items.length - 1].remove();
        }
    }

    // Show notification
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '9999',
            transform: 'translateX(400px)',
            transition: 'transform 0.3s ease'
        });

        // Set background color based on type
        const colors = {
            success: '#00d26a',
            error: '#ff4757',
            info: '#54a0ff',
            warning: '#feca57'
        };
        notification.style.backgroundColor = colors[type] || colors.info;

        // Add to document
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Start periodic data refresh
    startDataRefresh() {
        // Refresh data every 10 seconds
        setInterval(() => {
            this.loadBotStatus();
        }, 10000);
    }
}

// Action functions for buttons
window.restartBot = async function() {
    try {
        const response = await fetch('/api/restart', { method: 'POST' });
        if (response.ok) {
            dashboard.showNotification('Bot restart initiated', 'success');
            dashboard.addActivity('Bot restart requested');
        } else {
            dashboard.showNotification('Failed to restart bot', 'error');
        }
    } catch (error) {
        dashboard.showNotification('Failed to restart bot', 'error');
    }
};

window.clearLogs = async function() {
    try {
        const response = await fetch('/api/clear-logs', { method: 'POST' });
        if (response.ok) {
            dashboard.showNotification('Logs cleared successfully', 'success');
            dashboard.addActivity('Logs cleared');
            
            // Clear activity log on UI
            const activityLog = document.getElementById('activityLog');
            if (activityLog) {
                activityLog.innerHTML = '<div class="activity-item"><span class="timestamp">Now</span><span class="activity-text">Logs cleared</span></div>';
            }
        } else {
            dashboard.showNotification('Failed to clear logs', 'error');
        }
    } catch (error) {
        dashboard.showNotification('Failed to clear logs', 'error');
    }
};

window.testConnection = async function() {
    dashboard.showNotification('Testing connection...', 'info');
    dashboard.addActivity('Connection test started');
    
    try {
        const response = await fetch('/api/test-connection');
        const data = await response.json();
        
        if (data.success) {
            dashboard.showNotification('Connection test successful!', 'success');
            dashboard.addActivity('Connection test passed');
        } else {
            dashboard.showNotification('Connection test failed', 'error');
            dashboard.addActivity('Connection test failed');
        }
    } catch (error) {
        dashboard.showNotification('Connection test failed', 'error');
        dashboard.addActivity('Connection test failed');
    }
};

window.exportData = async function() {
    try {
        const response = await fetch('/api/export-data');
        const blob = await response.blob();
        
        // Create download link
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `echoheart-data-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        window.URL.revokeObjectURL(url);
        dashboard.showNotification('Data exported successfully', 'success');
        dashboard.addActivity('Data exported');
    } catch (error) {
        dashboard.showNotification('Failed to export data', 'error');
    }
};

// Initialize dashboard when page loads
let dashboard;
document.addEventListener('DOMContentLoaded', () => {
    dashboard = new EchoheartDashboard();
});