// Global state
let todos = [];
let currentFilter = 'all';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Add todo form
    document.getElementById('addTodoForm').addEventListener('submit', handleAddTodo);
    
    // Edit todo form
    document.getElementById('editTodoForm').addEventListener('submit', handleEditTodo);
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentFilter = e.currentTarget.dataset.filter;
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            renderTodos();
        });
    });
    
    // Close modal on background click
    document.getElementById('editModal').addEventListener('click', (e) => {
        if (e.target.id === 'editModal') {
            closeEditModal();
        }
    });
}

// Load todos from API
async function loadTodos() {
    try {
        const response = await fetch('/api/todos');
        if (!response.ok) throw new Error('Failed to load todos');
        todos = await response.json();
        renderTodos();
        updateCounts();
    } catch (error) {
        console.error('Error loading todos:', error);
        showNotification('เกิดข้อผิดพลาดในการโหลดข้อมูล', 'error');
    }
}

// Render todos based on current filter
function renderTodos() {
    const todosList = document.getElementById('todosList');
    const emptyState = document.getElementById('emptyState');
    
    let filteredTodos = todos;
    
    if (currentFilter === 'active') {
        filteredTodos = todos.filter(todo => !todo.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(todo => todo.completed);
    }
    
    if (filteredTodos.length === 0) {
        todosList.style.display = 'none';
        emptyState.classList.remove('hidden');
        
        if (currentFilter === 'active') {
            emptyState.innerHTML = '<p>🎉 ไม่มีรายการที่ต้องทำ เยี่ยมมาก!</p>';
        } else if (currentFilter === 'completed') {
            emptyState.innerHTML = '<p>📋 ยังไม่มีรายการที่เสร็จแล้ว</p>';
        } else {
            emptyState.innerHTML = '<p>🎉 ยังไม่มีรายการ เริ่มเพิ่มรายการแรกของคุณเลย!</p>';
        }
    } else {
        todosList.style.display = 'flex';
        emptyState.classList.add('hidden');
        todosList.innerHTML = filteredTodos.map(todo => createTodoElement(todo)).join('');
    }
}

// Create todo HTML element
function createTodoElement(todo) {
    const created = new Date(todo.created_at).toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const statusBadge = todo.completed 
        ? '<span class="status-badge completed">✓ เสร็จแล้ว</span>'
        : '<span class="status-badge active">⏳ รอดำเนินการ</span>';
    
    return `
        <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <div class="todo-header">
                <div class="checkbox-container">
                    <input 
                        type="checkbox" 
                        class="checkbox" 
                        ${todo.completed ? 'checked' : ''}
                        onchange="toggleTodo(${todo.id})"
                    >
                </div>
                <div class="todo-content">
                    <div class="todo-title">${escapeHtml(todo.title)}</div>
                    ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
                    <div class="todo-meta">
                        <span>📅 ${created}</span>
                        ${statusBadge}
                    </div>
                    <div class="todo-actions">
                        <button class="action-btn edit-btn" onclick="openEditModal(${todo.id})">
                            <span>✏️</span> แก้ไข
                        </button>
                        <button class="action-btn delete-btn" onclick="deleteTodo(${todo.id})">
                            <span>🗑️</span> ลบ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Handle add todo
async function handleAddTodo(e) {
    e.preventDefault();
    
    const title = document.getElementById('todoTitle').value.trim();
    const description = document.getElementById('todoDescription').value.trim();
    
    if (!title) {
        showNotification('กรุณากรอกชื่อรายการ', 'error');
        return;
    }
    
    try {
        const response = await fetch('/api/todos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description })
        });
        
        if (!response.ok) throw new Error('Failed to create todo');
        
        const newTodo = await response.json();
        todos.unshift(newTodo);
        
        // Clear form
        document.getElementById('todoTitle').value = '';
        document.getElementById('todoDescription').value = '';
        
        renderTodos();
        updateCounts();
        showNotification('เพิ่มรายการสำเร็จ!', 'success');
        
    } catch (error) {
        console.error('Error creating todo:', error);
        showNotification('เกิดข้อผิดพลาดในการเพิ่มรายการ', 'error');
    }
}

// Toggle todo completion
async function toggleTodo(id) {
    try {
        const response = await fetch(`/api/todos/${id}/toggle`, {
            method: 'PATCH'
        });
        
        if (!response.ok) throw new Error('Failed to toggle todo');
        
        const updatedTodo = await response.json();
        const index = todos.findIndex(t => t.id === id);
        if (index !== -1) {
            todos[index] = updatedTodo;
        }
        
        renderTodos();
        updateCounts();
        showNotification('อัปเดตสถานะสำเร็จ!', 'success');
        
    } catch (error) {
        console.error('Error toggling todo:', error);
        showNotification('เกิดข้อผิดพลาดในการอัปเดตสถานะ', 'error');
        loadTodos(); // Reload to restore state
    }
}

// Open edit modal
function openEditModal(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    
    document.getElementById('editTodoId').value = todo.id;
    document.getElementById('editTodoTitle').value = todo.title;
    document.getElementById('editTodoDescription').value = todo.description || '';
    
    document.getElementById('editModal').classList.add('active');
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editModal').classList.remove('active');
    document.getElementById('editTodoForm').reset();
}

// Handle edit todo
async function handleEditTodo(e) {
    e.preventDefault();
    
    const id = parseInt(document.getElementById('editTodoId').value);
    const title = document.getElementById('editTodoTitle').value.trim();
    const description = document.getElementById('editTodoDescription').value.trim();
    
    if (!title) {
        showNotification('กรุณากรอกชื่อรายการ', 'error');
        return;
    }
    
    try {
        const response = await fetch(`/api/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description })
        });
        
        if (!response.ok) throw new Error('Failed to update todo');
        
        const updatedTodo = await response.json();
        const index = todos.findIndex(t => t.id === id);
        if (index !== -1) {
            todos[index] = updatedTodo;
        }
        
        closeEditModal();
        renderTodos();
        showNotification('แก้ไขรายการสำเร็จ!', 'success');
        
    } catch (error) {
        console.error('Error updating todo:', error);
        showNotification('เกิดข้อผิดพลาดในการแก้ไขรายการ', 'error');
    }
}

// Delete todo
async function deleteTodo(id) {
    if (!confirm('คุณต้องการลบรายการนี้ใช่หรือไม่?')) {
        return;
    }
    
    try {
        const response = await fetch(`/api/todos/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Failed to delete todo');
        
        todos = todos.filter(t => t.id !== id);
        renderTodos();
        updateCounts();
        showNotification('ลบรายการสำเร็จ!', 'success');
        
    } catch (error) {
        console.error('Error deleting todo:', error);
        showNotification('เกิดข้อผิดพลาดในการลบรายการ', 'error');
    }
}

// Update counts
function updateCounts() {
    const all = todos.length;
    const active = todos.filter(t => !t.completed).length;
    const completed = todos.filter(t => t.completed).length;
    
    document.getElementById('countAll').textContent = all;
    document.getElementById('countActive').textContent = active;
    document.getElementById('countCompleted').textContent = completed;
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
