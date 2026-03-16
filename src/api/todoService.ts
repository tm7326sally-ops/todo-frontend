import todoClient from './todoClient';

// RDSからToDoリストを取得する関数
export const getTodoList = async () => {
  const response = await todoClient.get('/todos'); // baseURLが .../api ならこれでOK
  return response.data;
};

// 新しくToDoを追加する関数（今後使う用）
export const createTodo = async (title: string) => {
  const response = await todoClient.post('/todos', { title, completed: false });
  return response.data;
};

// 指定したIDのToDoを削除する関数
export const removeTodo = async (id: number) => {
  // baseURL(/api) + /todos/${id} = /api/todos/4 のようなURLになります
  await todoClient.delete(`/todos/${id}`);
};