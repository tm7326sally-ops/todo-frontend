import axios from 'axios';

// BackendのURLを指定
const todoClient = axios.create({
  // baseURL: 'http://localhost:8080/api/todos',
  // 環境変数があればそれを使う。なければローカルの8080を使う。
  // baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/todos'
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
});

export default todoClient;