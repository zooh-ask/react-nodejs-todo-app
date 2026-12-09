const apiUrl = import.meta.env.VITE_API_URL;

// APIにリクエストを送信し、ユーザーを登録する
export async function register(email: string, password: string) {
  const res = await fetch(`${apiUrl}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (res.status === 409) throw new Error('そのメールアドレスはすでに登録済みです');
  if (!res.ok) throw new Error('会員登録に失敗しました');
}

// APIにリクエストを送信し、ログインする
export async function login(email: string, password: string) {
  const res = await fetch(`${apiUrl}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    credentials: 'include',
  });

  if (!res.ok) throw new Error('ログインに失敗しました');
}

// APIリクエストを送信し、ログアウトする
export async function logout() {
  const res = await fetch(`${apiUrl}/auth/logout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
  });

  if (!res.ok) throw new Error('ログアウトに失敗しました');
}

// APIリクエストを送信し、ログイン状態を取得する
export async function fetchLoginStatus() {
  try {
    const res = await fetch(`${apiUrl}/auth/check`, {
      credentials: 'include',
    });

    // ログイン済み or 未ログイン
    if (res.status === 200) return true;
    if (res.status === 401) return false;

    // それ以外のステータスコードはエラーとみなす
    throw new Error('ログイン状態の取得に失敗しました')
  } catch (err) {
    console.error(err);
    return false;
  }
}