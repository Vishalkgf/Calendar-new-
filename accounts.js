let all_accounts = [
  /* {
      id: '1',
      name: 'vishal ahirwar ',
      mobile_number: '',
      password: '626949',
      email_id: 'vishalahirwarguna123@gmail.com',
      language: 'hindi',
      theme: 'light',
      user_img: 'https://images.unsplash.com/photo-1795736322569-4b3dfbe79144?q=80&w=1315&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
       deta: '',
    },*/
  
]

const API_URL =
  'https://script.google.com/macros/s/AKfycbzytjS-2Pbiq45HVAbCkDczb2hToB0LRuPQ3T296AdPRHAynRwFZABJ4m_pBgcB2luupA/exec';

async function loadUsers(rowsBody, setStatus) {
  setStatus?.('Loading...');
  try {
    const res = await fetch(API_URL, {
      cache: 'no-store',
      redirect: 'follow'
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    
    const text = await res.text();
    const json = JSON.parse(text);
    if (!json.ok) {
      setStatus?.('Error: ' + json.error);
      return [];
    }
    
    all_accounts = Array.isArray(json.data) ? json.data : [];
    for (var i = 0; i < all_accounts.length; i++) {
      let str = all_accounts[i].password
      all_accounts[i].password = String(str)
    }
    update_deta()
    check_login()
    if (!login_true) {
      divtoggle('login_navbtn')
    }
    console.log(all_accounts)
    return all_accounts;
  } catch (err) {
    console.error(err);
    setStatus?.('Error: ' + err.message);
    return [];
  }
}


loadUsers()

    async function parseJsonResponse(res) {
      const text = await res.text();
      try {
        return JSON.parse(text);
      } catch {
        throw new Error(
          `HTTP ${res.status}: Non-JSON response received`);
      }
    }


async function postAction(payload) {
  console.log('loading...')
  const res = await fetch(API_URL, {
    method: 'POST',
    mode: 'cors',
    redirect: 'follow',
    cache: 'no-store',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await parseJsonResponse(res);
  if (!json.ok) throw new Error(json.error || 'Request failed');
  return json;
}