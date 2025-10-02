// Data Storage
let users = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "admin", status: "active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "employee", status: "active" },
    { id: 3, name: "Robert Johnson", email: "robert@example.com", role: "manager", status: "active" },
    { id: 4, name: "Emily Davis", email: "emily@example.com", role: "employee", status: "inactive" },
    { id: 5, name: "Michael Wilson", email: "michael@example.com", role: "employee", status: "active" },
    { id: 6, name: "Sarah Brown", email: "sarah@example.com", role: "employee", status: "active" },
    { id: 7, name: "David Lee", email: "david@example.com", role: "manager", status: "active" },
    { id: 8, name: "Lisa Anderson", email: "lisa@example.com", role: "employee", status: "inactive" }
];

let attendanceRecords = [
    { id: 1, userId: 1, date: new Date().toISOString().split('T')[0], checkIn: "09:00", checkOut: "17:30", status: "present" },
    { id: 2, userId: 2, date: new Date().toISOString().split('T')[0], checkIn: "09:15", checkOut: "17:45", status: "late" },
    { id: 3, userId: 3, date: new Date().toISOString().split('T')[0], checkIn: "08:45", checkOut: "17:00", status: "present" },
    { id: 4, userId: 5, date: new Date().toISOString().split('T')[0], checkIn: "09:30", checkOut: "", status: "late" },
    { id: 5, userId: 6, date: new Date().toISOString().split('T')[0], checkIn: "08:50", checkOut: "17:20", status: "present" },
    { id: 6, userId: 7, date: new Date().toISOString().split('T')[0], checkIn: "09:00", checkOut: "17:30", status: "present" }
];

let historyRecords = [
    { id: 1, userId: 1, date: "2023-10-15", checkIn: "09:00", checkOut: "17:30", status: "present" },
    { id: 2, userId: 2, date: "2023-10-15", checkIn: "09:15", checkOut: "17:45", status: "late" },
    { id: 3, userId: 3, date: "2023-10-15", checkIn: "08:45", checkOut: "17:00", status: "present" },
    { id: 4, userId: 4, date: "2023-10-15", checkIn: "", checkOut: "", status: "absent" },
    { id: 5, userId: 5, date: "2023-10-15", checkIn: "09:30", checkOut: "17:15", status: "late" },
    { id: 6, userId: 6, date: "2023-10-15", checkIn: "08:50", checkOut: "17:20", status: "present" },
    { id: 7, userId: 7, date: "2023-10-15", checkIn: "09:00", checkOut: "17:30", status: "present" },
    { id: 8, userId: 8, date: "2023-10-15", checkIn: "", checkOut: "", status: "absent" },
    { id: 9, userId: 1, date: "2023-10-14", checkIn: "09:00", checkOut: "17:30", status: "present" },
    { id: 10, userId: 2, date: "2023-10-14", checkIn: "09:15", checkOut: "17:45", status: "late" },
    { id: 11, userId: 3, date: "2023-10-14", checkIn: "08:45", checkOut: "17:00", status: "present" },
    { id: 12, userId: 4, date: "2023-10-14", checkIn: "09:00", checkOut: "17:15", status: "present" },
    { id: 13, userId: 5, date: "2023-10-14", checkIn: "09:30", checkOut: "17:15", status: "late" },
    { id: 14, userId: 6, date: "2023-10-14", checkIn: "08:50", checkOut: "17:20", status: "present" },
    { id: 15, userId: 7, date: "2023-10-14", checkIn: "09:00", checkOut: "17:30", status: "present" },
    { id: 16, userId: 8, date: "2023-10-14", checkIn: "", checkOut: "", status: "absent" }
];

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const contentSections = document.querySelectorAll('.content-section');
const headerTitle = document.querySelector('.header h2');

// Modal Elements
const userModal = document.getElementById('userModal');
const attendanceModal = document.getElementById('attendanceModal');
const userForm = document.getElementById('userForm');
const attendanceForm = document.getElementById('attendanceForm');

// Toast Element
const toast = document.getElementById('toast');
const toastIcon = document.getElementById('toastIcon');
const toastMessage = document.getElementById('toastMessage');

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    renderUsersTable();
    renderAttendanceTable();
    renderHistoryTable();
    renderWeeklyChart();
    populateAttendanceUserSelect();
    
    // Set today's date as default for history filter
    document.getElementById('historyDate').valueAsDate = new Date();
});

// Navigation
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links and sections
        navLinks.forEach(l => l.classList.remove('active'));
        contentSections.forEach(s => s.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Show corresponding section
        const sectionId = this.getAttribute('data-section');
        document.getElementById(sectionId).classList.add('active');
        
        // Update header title
        const sectionTitle = this.querySelector('span').textContent;
        headerTitle.textContent = sectionTitle;
    });
});

// User Management Functions
function renderUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';
    
    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="user-info">
                    <div class="user-avatar-small">${user.name.split(' ').map(n => n[0]).join('')}</div>
                    <div>${user.name}</div>
                </div>
            </td>
            <td>${user.email}</td>
            <td>${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</td>
            <td>
                <span class="status-badge ${user.status}">${user.status.charAt(0).toUpperCase() + user.status.slice(1)}</span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit-user" data-id="${user.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-user" data-id="${user.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    // Add event listeners to action buttons
    document.querySelectorAll('.edit-user').forEach(btn => {
        btn.addEventListener('click', function() {
            const userId = parseInt(this.getAttribute('data-id'));
            editUser(userId);
        });
    });
    
    document.querySelectorAll('.delete-user').forEach(btn => {
        btn.addEventListener('click', function() {
            const userId = parseInt(this.getAttribute('data-id'));
            deleteUser(userId);
        });
    });
}

function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        document.getElementById('userName').value = user.name;
        document.getElementById('userEmail').value = user.email;
        document.getElementById('userRole').value = user.role;
        document.getElementById('userStatus').value = user.status;
        
        document.querySelector('.modal-title').textContent = 'Edit User';
        userModal.classList.add('active');
        
        // Change form submission to update instead of create
        userForm.setAttribute('data-edit-id', userId);
    }
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        users = users.filter(u => u.id !== userId);
        renderUsersTable();
        showToast('User deleted successfully', 'success');
    }
}

// Attendance Management Functions
function renderAttendanceTable() {
    const tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = '';
    
    attendanceRecords.forEach(record => {
        const user = users.find(u => u.id === record.userId);
        if (user) {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div class="user-info">
                        <div class="user-avatar-small">${user.name.split(' ').map(n => n[0]).join('')}</div>
                        <div>${user.name}</div>
                    </div>
                </td>
                <td>${record.checkIn || '-'}</td>
                <td>${record.checkOut || '-'}</td>
                <td>
                    <span class="status-badge ${record.status}">${record.status.charAt(0).toUpperCase() + record.status.slice(1)}</span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit-attendance" data-id="${record.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete-attendance" data-id="${record.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        }
    });
    
    // Add event listeners to action buttons
    document.querySelectorAll('.edit-attendance').forEach(btn => {
        btn.addEventListener('click', function() {
            const recordId = parseInt(this.getAttribute('data-id'));
            editAttendance(recordId);
        });
    });
    
    document.querySelectorAll('.delete-attendance').forEach(btn => {
        btn.addEventListener('click', function() {
            const recordId = parseInt(this.getAttribute('data-id'));
            deleteAttendance(recordId);
        });
    });
}

function editAttendance(recordId) {
    const record = attendanceRecords.find(r => r.id === recordId);
    if (record) {
        document.getElementById('attendanceUser').value = record.userId;
        document.getElementById('checkInTime').value = record.checkIn;
        document.getElementById('checkOutTime').value = record.checkOut;
        document.getElementById('attendanceStatus').value = record.status;
        
        document.querySelector('.modal-title').textContent = 'Edit Attendance';
        attendanceModal.classList.add('active');
        
        // Change form submission to update instead of create
        attendanceForm.setAttribute('data-edit-id', recordId);
    }
}

function deleteAttendance(recordId) {
    if (confirm('Are you sure you want to delete this attendance record?')) {
        attendanceRecords = attendanceRecords.filter(r => r.id !== recordId);
        renderAttendanceTable();
        showToast('Attendance record deleted successfully', 'success');
    }
}

// History Functions
function renderHistoryTable(filterDate = null) {
    const tbody = document.getElementById('historyTableBody');
    tbody.innerHTML = '';
    
    let records = [...historyRecords];
    
    // Filter by date if provided
    if (filterDate) {
        records = records.filter(r => r.date === filterDate);
    }
    
    // Sort by date (newest first)
    records.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    records.forEach(record => {
        const user = users.find(u => u.id === record.userId);
        if (user) {
            // Calculate duration
            let duration = '-';
            if (record.checkIn && record.checkOut) {
                const checkIn = new Date(`2000-01-01T${record.checkIn}`);
                const checkOut = new Date(`2000-01-01T${record.checkOut}`);
                const diffMs = checkOut - checkIn;
                const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
                const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
                duration = `${diffHours}h ${diffMins}m`;
            }
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${record.date}</td>
                <td>
                    <div class="user-info">
                        <div class="user-avatar-small">${user.name.split(' ').map(n => n[0]).join('')}</div>
                        <div>${user.name}</div>
                    </div>
                </td>
                <td>${record.checkIn || '-'}</td>
                <td>${record.checkOut || '-'}</td>
                <td>
                    <span class="status-badge ${record.status}">${record.status.charAt(0).toUpperCase() + record.status.slice(1)}</span>
                </td>
                <td>${duration}</td>
            `;
            tbody.appendChild(tr);
        }
    });
}

// Chart Functions
function renderWeeklyChart() {
    const chartContainer = document.getElementById('weeklyChart');
    
    // Generate data for the last 7 days
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const data = [95, 87, 92, 88, 94, 45, 30]; // Sample attendance percentages
    
    chartContainer.innerHTML = '';
    
    // Find max value for scaling
    const maxValue = Math.max(...data);
    
    days.forEach((day, index) => {
        const barItem = document.createElement('div');
        barItem.className = 'bar-item';
        
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${(data[index] / maxValue) * 100}%`;
        
        const barValue = document.createElement('div');
        barValue.className = 'bar-value';
        barValue.textContent = `${data[index]}%`;
        bar.appendChild(barValue);
        
        const barLabel = document.createElement('div');
        barLabel.className = 'bar-label';
        barLabel.textContent = day;
        
        barItem.appendChild(bar);
        barItem.appendChild(barLabel);
        chartContainer.appendChild(barItem);
    });
}

// Form Functions
function populateAttendanceUserSelect() {
    const select = document.getElementById('attendanceUser');
    select.innerHTML = '<option value="">Select User</option>';
    
    users.forEach(user => {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = user.name;
        select.appendChild(option);
    });
}

// Modal Functions
document.getElementById('addUserBtn').addEventListener('click', function() {
    document.querySelector('.modal-title').textContent = 'Add New User';
    userForm.reset();
    userForm.removeAttribute('data-edit-id');
    userModal.classList.add('active');
});

document.getElementById('markAttendanceBtn').addEventListener('click', function() {
    document.querySelector('.modal-title').textContent = 'Mark Attendance';
    attendanceForm.reset();
    attendanceForm.removeAttribute('data-edit-id');
    attendanceModal.classList.add('active');
});

document.getElementById('closeUserModal').addEventListener('click', function() {
    userModal.classList.remove('active');
});

document.getElementById('closeAttendanceModal').addEventListener('click', function() {
    attendanceModal.classList.remove('active');
});

document.getElementById('cancelUserBtn').addEventListener('click', function() {
    userModal.classList.remove('active');
});

document.getElementById('cancelAttendanceBtn').addEventListener('click', function() {
    attendanceModal.classList.remove('active');
});

// Form Submissions
userForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const editId = this.getAttribute('data-edit-id');
    
    if (editId) {
        // Update existing user
        const userId = parseInt(editId);
        const userIndex = users.findIndex(u => u.id === userId);
        
        if (userIndex !== -1) {
            users[userIndex] = {
                ...users[userIndex],
                name: document.getElementById('userName').value,
                email: document.getElementById('userEmail').value,
                role: document.getElementById('userRole').value,
                status: document.getElementById('userStatus').value
            };
            
            showToast('User updated successfully', 'success');
        }
    } else {
        // Add new user
        const newUser = {
            id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
            name: document.getElementById('userName').value,
            email: document.getElementById('userEmail').value,
            role: document.getElementById('userRole').value,
            status: document.getElementById('userStatus').value
        };
        
        users.push(newUser);
        showToast('User added successfully', 'success');
    }
    
    renderUsersTable();
    populateAttendanceUserSelect();
    userModal.classList.remove('active');
    userForm.reset();
    userForm.removeAttribute('data-edit-id');
});

attendanceForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const editId = this.getAttribute('data-edit-id');
    
    if (editId) {
        // Update existing attendance record
        const recordId = parseInt(editId);
        const recordIndex = attendanceRecords.findIndex(r => r.id === recordId);
        
        if (recordIndex !== -1) {
            attendanceRecords[recordIndex] = {
                ...attendanceRecords[recordIndex],
                userId: parseInt(document.getElementById('attendanceUser').value),
                checkIn: document.getElementById('checkInTime').value,
                checkOut: document.getElementById('checkOutTime').value,
                status: document.getElementById('attendanceStatus').value
            };
            
            showToast('Attendance updated successfully', 'success');
        }
    } else {
        // Add new attendance record
        const newRecord = {
            id: attendanceRecords.length > 0 ? Math.max(...attendanceRecords.map(r => r.id)) + 1 : 1,
            userId: parseInt(document.getElementById('attendanceUser').value),
            date: new Date().toISOString().split('T')[0],
            checkIn: document.getElementById('checkInTime').value,
            checkOut: document.getElementById('checkOutTime').value,
            status: document.getElementById('attendanceStatus').value
        };
        
        attendanceRecords.push(newRecord);
        showToast('Attendance marked successfully', 'success');
    }
    
    renderAttendanceTable();
    attendanceModal.classList.remove('active');
    attendanceForm.reset();
    attendanceForm.removeAttribute('data-edit-id');
});

// History Filter
document.getElementById('filterHistoryBtn').addEventListener('click', function() {
    const filterDate = document.getElementById('historyDate').value;
    renderHistoryTable(filterDate);
});

// Toast Notification Function
function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    
    if (type === 'success') {
        toastIcon.className = 'toast-icon success';
        toastIcon.innerHTML = '<i class="fas fa-check"></i>';
    } else if (type === 'error') {
        toastIcon.className = 'toast-icon error';
        toastIcon.innerHTML = '<i class="fas fa-exclamation"></i>';
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Period Chart Buttons
document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // In a real application, this would fetch different data based on the period
        // For now, we'll just regenerate the chart with different sample data
        const period = this.textContent;
        let data;
        
        if (period === 'Week') {
            data = [95, 87, 92, 88, 94, 45, 30];
        } else if (period === 'Month') {
            data = [90, 85, 88, 92, 87, 89, 91, 86, 88, 90, 92, 94, 89, 87, 85, 88, 90, 92, 94, 91, 89, 87, 85, 83, 82, 84, 86, 88, 90, 92];
        } else {
            data = [88, 90, 92, 89, 87, 85, 83, 82, 84, 86, 88, 90];
        }
        
        // Update chart with new data
        const chartContainer = document.getElementById('weeklyChart');
        chartContainer.innerHTML = '';
        
        const maxValue = Math.max(...data);
        
        data.forEach((value, index) => {
            const barItem = document.createElement('div');
            barItem.className = 'bar-item';
            
            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = `${(value / maxValue) * 100}%`;
            
            const barValue = document.createElement('div');
            barValue.className = 'bar-value';
            barValue.textContent = `${value}%`;
            bar.appendChild(barValue);
            
            const barLabel = document.createElement('div');
            barLabel.className = 'bar-label';
            barLabel.textContent = index + 1;
            
            barItem.appendChild(bar);
            barItem.appendChild(barLabel);
            chartContainer.appendChild(barItem);
        });
    });
});