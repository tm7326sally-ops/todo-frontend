import { useEffect, useState } from 'react';
// import todoClient from './api/todoClient';
import { getTodoList, createTodo, removeTodo } from './api/todoService'; // 先ほど作った関数をインポート
import { CheckCircle2, Circle, Trash2, Plus } from 'lucide-react';

// 型定義（JavaのRecordに対応）
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');

  // 1. データ取得
  // 一覧を取得してStateにセットする関数を、コンポーネント直下に定義する
  const fetchTodos = async () => {
    try {
      const data = await getTodoList(); // サービス関数を呼び出し
      setTodos(data); // ここでStateを更新すると、Reactが画面を再描画します
    } catch (error) {
      console.error("一覧の取得に失敗しました", error);
    }
  };

  // 初回読み込み時に実行する
  useEffect(() => {
    fetchTodos();
  }, []);


  // 2. 追加
  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. フロントエンドでのチェック（サーバーに送る前に止める）
    if (!newTodo.trim()) {
      alert("タスクを入力してください");
      return;
    }

    try {
      // 2. サーバーへリクエスト
      // await todoClient.post('', { title: newTodo });
      await createTodo(newTodo);
      setNewTodo('');
      fetchTodos();
    } catch (error: any) {
      // 3. エラーが起きた時の処理（バリデーション違反やサーバー停止など）
      // サーバーから返ってきたエラーメッセージがあればそれを、なければ汎用メッセージを表示
      const message = error.response?.data?.error || "サーバーとの通信に失敗しました";
      alert(message);
    }
  };

  // 3. 完了状態の切り替え
  const toggleTodo = async (id: number) => {
    // await todoClient.patch(`/${id}/toggle`);
    await removeTodo(id);
    await fetchTodos();
  };

  // 4. 削除
  const deleteTodo = async (id: number) => {
    try {
      // 修正前: await todoClient.delete(`/${id}`);
      // 修正後: 作成したサービス関数を呼ぶ
      await removeTodo(id);
      
      // 削除に成功したら、一覧を再取得して画面を更新
      await fetchTodos(); 
    } catch (error) {
      console.error("削除に失敗しました", error);
      alert("削除できませんでした");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-4 py-2">
          <h1 className="text-gray-800 font-bold text-2xl uppercase">Todo App</h1>
        </div>
        <form className="w-full max-w-sm mx-auto px-4 py-2" onSubmit={addTodo}>
          <div className="flex items-center border-b-2 border-blue-500 py-2">
            <input
              className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
              type="text"
              placeholder="新しいタスクを追加..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
            />
            <button className="flex-shrink-0 bg-blue-500 hover:bg-blue-700 border-blue-500 hover:border-blue-700 text-sm border-4 text-white py-1 px-2 rounded" type="submit">
              <Plus size={20} />
            </button>
          </div>
        </form>
        <ul className="divide-y divide-gray-200 px-4">
          {todos.map((todo) => (
            <li key={todo.id} className="py-4 flex items-center justify-between">
              <div className="flex items-center cursor-pointer" onClick={() => toggleTodo(todo.id)}>
                {todo.completed ? <CheckCircle2 className="text-green-500 mr-3" /> : <Circle className="text-gray-400 mr-3" />}
                <span className={`${todo.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>{todo.title}</span>
              </div>
              <button onClick={() => deleteTodo(todo.id)} className="text-red-500 hover:text-red-700">
                <Trash2 size={20} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;