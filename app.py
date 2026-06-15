from flask import Flask, render_template, request, jsonify
from datetime import datetime
import os

app = Flask(__name__)

# In-memory storage for Vercel serverless deployment
# Note: Data will be lost on serverless function restart
# For production, consider using Vercel KV, Postgres, or external database
todos_storage = {}
next_id = 1

def get_current_timestamp():
    """Get current timestamp as string"""
    return datetime.now().isoformat()

@app.route('/')
def index():
    """Render main page"""
    return render_template('index.html')

@app.route('/api/todos', methods=['GET'])
def get_todos():
    """Get all todos"""
    # Convert dict to list and sort by created_at (newest first)
    todos_list = list(todos_storage.values())
    todos_list.sort(key=lambda x: x['created_at'], reverse=True)
    return jsonify(todos_list)

@app.route('/api/todos', methods=['POST'])
def create_todo():
    """Create a new todo"""
    global next_id
    
    data = request.get_json()
    title = data.get('title', '').strip()
    description = data.get('description', '').strip()
    
    if not title:
        return jsonify({'error': 'Title is required'}), 400
    
    # Create new todo
    todo = {
        'id': next_id,
        'title': title,
        'description': description,
        'completed': 0,
        'created_at': get_current_timestamp(),
        'updated_at': get_current_timestamp()
    }
    
    todos_storage[next_id] = todo
    next_id += 1
    
    return jsonify(todo), 201

@app.route('/api/todos/<int:todo_id>', methods=['PUT'])
def update_todo(todo_id):
    """Update a todo"""
    if todo_id not in todos_storage:
        return jsonify({'error': 'Todo not found'}), 404
    
    data = request.get_json()
    todo = todos_storage[todo_id]
    
    title = data.get('title', todo['title']).strip()
    description = data.get('description', todo['description'] or '').strip()
    completed = data.get('completed', todo['completed'])
    
    if not title:
        return jsonify({'error': 'Title is required'}), 400
    
    # Update todo
    todo['title'] = title
    todo['description'] = description
    todo['completed'] = completed
    todo['updated_at'] = get_current_timestamp()
    
    return jsonify(todo)

@app.route('/api/todos/<int:todo_id>', methods=['DELETE'])
def delete_todo(todo_id):
    """Delete a todo"""
    if todo_id not in todos_storage:
        return jsonify({'error': 'Todo not found'}), 404
    
    del todos_storage[todo_id]
    
    return jsonify({'message': 'Todo deleted successfully'})

@app.route('/api/todos/<int:todo_id>/toggle', methods=['PATCH'])
def toggle_todo(todo_id):
    """Toggle todo completion status"""
    if todo_id not in todos_storage:
        return jsonify({'error': 'Todo not found'}), 404
    
    todo = todos_storage[todo_id]
    todo['completed'] = 0 if todo['completed'] else 1
    todo['updated_at'] = get_current_timestamp()
    
    return jsonify(todo)

# For Vercel serverless
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-secret-key-change-in-production')

if __name__ == '__main__':
    # For local development only
    print("Starting Todo App Server...")
    print("Note: Using in-memory storage (data will be lost on restart)")
    app.run(debug=True, host='0.0.0.0', port=5000)
