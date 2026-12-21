import {useEffect, useMemo, useState} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const PRODUCT_LIST_API_URL = '/api/products'
const PRODUCT_MANAGEMENT_API_URL = '/api/product-management'
const PRODUCT_REGISTRATION_API_URL = '/api/product-registration'
const AUTH_STATUS_URL = '/api/auth/status'
const LOGIN_URL = '/api/login'
const LOGOUT_URL = '/api/logout'
const PRODUCT_DELETE_API_URL = '/api/product-management'

function Header({auth, onLogout, loginOnly = false}) {
  return(
      <header className="topbar">
        <a className="brand" href="/product-list">商品管理フォーム</a>
        {!loginOnly && (
            <nav className="nav">
              <a href="/product-list">商品一覧</a>
              {auth.isAdmin && <a href="/product-management">商品管理</a>}
              {!auth.authenticated && <a href="/login">ログイン</a>}
              {!auth.authenticated && <span className="login-status">未ログイン状態</span> }
              {auth.authenticated && (
                  <form onSubmit={onLogout}>
                      {/*<span classname="login-status">{auth.username}でログイン中</span>*/}
                    <span className="login-status">
                      <span style={{color: auth.isAdmin ? '#f97316' : '#2563ed'}}>
                          {/*<span className={auth.isAdmin ? 'role-admin-username' : 'role-user-username'}>*/}
                          {auth.username}
                      </span>
                      {'　'}でログイン中
                    </span>
                    <button type="submit">ログアウト</button>
                  </form>
              )}
            </nav>
        )}
      </header>
  )
}

function LoginPage({auth}){
    const params = new URLSearchParams(window.location.search)
    const hasLogout = params.has('logout')
    const [loginError, setLoginError] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const login = async (event) => {
        event.preventDefault()
        setLoginError(false)

        const formData = new FormData(event.currentTarget)
        const body = new URLSearchParams(formData)

        try {
            const response = await fetch(LOGIN_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                credentials: 'include',
                body,
            })

            if (!response.ok) {
                setLoginError(true)
                return
            }

            window.location.href = '/product-list'
        } catch {
            setLoginError(true)
        }
    }

    return(
    <>
        <Header auth={auth} loginOnly />
        <main className="container narrow">
            <section className="page-head">
                <h1>ログイン</h1><br　/>
                <p>ユーザー名とパスワードを入力してください。</p>
            </section>

            <form className="form" onSubmit={login}>
                {loginError && <p className="alert">ユーザー名またはパスワードが違います。</p> }
                {hasLogout && <p className="notice">ログアウトしました。</p> }

                <label>
                    ユーザー名
                    <input name="username" autoComplete="username" placeholder="ユーザー名を入力してください" required />
                </label>

                <label>
                    パスワード
                    <div className="password-field">
                        <input
                            name="password"
                            type={showPassword ? 'text' : "password"}
                            autoComplete="current-password"
                            placeholder="パスワードを入力してください"
                            required
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? '非表示' : '表示'}
                        </button>
                    </div>
                </label>

                <button type="submit">ログイン</button>
            </form>
        </main>
    </>
    )
}

function ProductList({products,loading}){
    const [searchKeyword, setSearchKeyword] = useState('')

    if (loading){
        return <p className="empty">商品を読み込み中です。</p>
    }

    if (products.length === 0){
        return <p className="empty">表示できる商品はまだありません。</p>
    }

    const filteredProducts = products.filter((product) => product.name.includes(searchKeyword))

    return (
        <>
            <div className="product-search">
                <input
                value={searchKeyword}
                onChange={(event) => setSearchKeyword(event.target.value)}
                placeholder="商品名で検索"
                />
            </div>

            {filteredProducts.length === 0 ? (
                <p className="empty">検索条件に一致する商品はありません。</p>
            ) : (
                <section className="grid">
                    {filteredProducts.map((product) => (
                        <article className="product-card" key={product.id}>
                            <h2>{product.name}</h2>
                            <p><span>￥</span><span>{product.price.toLocaleString()}</span></p>
                        </article>
                    ))}
                </section>
            )}
        </>
    )
}

function ProductManagement({products = [], loading, onTogglePublished, onDeleteProduct}) {
    if (loading) {
        return <p className="empty">商品を読み込み中です。</p>
    }

    if (products.length === 0) {
        return <p className="empty">管理できる商品はまだありません。</p>
    }

    return(
        <table>
            <thead>
            <tr>
                <th>商品ID</th>
                <th>商品名</th>
                <th>値段</th>
                <th>在庫数</th>
                <th>公開 / 非公開</th>
                <th></th>
            </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
            <td>{product.id}</td>
            <td>{product.name}</td>
            <td><span>￥</span><span>{product.price.toLocaleString()}</span></td>
            <td>{product.stock}</td>
            <td>{product.published ? '公開' : '非公開'}</td>
            <td>
                <button type="button" onClick={() => onTogglePublished(product)}>
                    {product.published ? '非公開にする' : '公開する'}
                </button>

                <button
                    type="button"
                    onClick={() => onDeleteProduct(product)}
                >
                    削除
                </button>
            </td>
                </tr>
            ))}
            </tbody>
    </table>
  )
}

function ProductRegistration({ onCreated }) {
  const [form, setForm] = useState({
    name: '',
    price: '',
    stock: '',
    published: false,
  })
  const [submitting, setSubmitting] = useState(false)

  const updateForm = (event) => {
    const {name, value, type, checked} = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const submitProduct = async (event) => {
      event.preventDefault()
      setSubmitting(true)

      await onCreated({
          name: form.name,
          price: Number(form.price),
          stock: Number(form.stock),
          published: form.published,
      })

      setSubmitting(false)
  }

  return(
      <form className="form" onSubmit={submitProduct}>
          <label>
              商品名
              <input
                  name="name"
                  value={form.name}
                  onChange={updateForm}
                  placeholder="商品名を入力してください"
                  required
              />
          </label>

          <label>
              値段
              <input
                  name="price"
                  type="number"
                  min="1"
                  value={form.price}
                  onChange={updateForm}
                  placeholder="値段を入力してください"
                  required
              />
          </label>

          <label>
              在庫数
              <input
                  name="stock"
                  type="number"
                  min="0"
                  max="100"
                  value={form.stock}
                  onChange={updateForm}
                  placeholder="在庫数を入力してください"
                  required
              />
          </label>

          <label className="check">
              <input
                  name="published"
                  type="checkbox"
                  checked={form.published}
                  onChange={updateForm}
              />
              公開する
          </label>

          <p className="form-help">
              {form.published ? '公開の状態で商品を登録します。' : '非公開の状態で商品を登録します。'}
          </p>
          <p className="form-help">
              ※「公開する」のチェックボックスのチェックを有効にした状態で登録した場合は商品一覧画面に商品情報が表示されます。
          </p>

          <button type="submit" disabled={submitting}>
              {submitting ? '登録中．．．' : '登録する'}
          </button>
      </form>
  )
}

function AccessDeniedPage({auth, onLogout}){
  const pageDescription = window.location.href
  ? '管理者ユーザーでアクセス可能な商品管理画面では、登録されている全商品の管理することができます。'
  : '管理者ユーザーでアクセス可能な商品管理画面では、新しく商品を登録することができます。'

  return (
      <>
      <Header auth={auth} onLogout={onLogout} />
          <main className="container narrow">
              <section className="page-head">
                  <p className="alert">商品管理、商品登録には管理者ユーザーでのログインが必要です。</p>
                  <p className="access-denied-detail">{pageDescription}</p>
              </section>

              <div className="actions">
                  <a className="button" href="/product-list">商品一覧へ戻る</a>
                  {auth.authenticated && (
                      <form onSubmit={onLogout}>
                          <button type="submit">ログアウト</button>
                      </form>
                  )}
              </div>
          </main>
      </>
      )
}


function App(){
  const [auth, setAuth]=useState({
    authenticated: false,
    username: null,
    isAdmin: false,
  })
  const [products, setProducts]=useState([])
  const [messages,setMessages]=useState('')
  const [loading, setLoading]=useState(true)
  const [accessDenied, setAccessDenied]=useState(false)
  const path = window.location.pathname
  const params = new URLSearchParams(window.location.search)
  const registrationFlag = params.get("registration") === 'true'
  const adminOnlyPage = path === '/product-management' || path ==='/product-registration'

  const pageTitle = useMemo(() =>{
    if (path === '/product-management'){
      return '商品管理'
    }

    if (path === '/product-registration'){
      return '商品登録'
    }

    return '商品一覧'
  },[path])


    const loadAuth = async () => {
      const guestAuth = {
          authenticated: false,
          username: null,
          isAdmin: false,
      }

      try{
          const response = await fetch(AUTH_STATUS_URL, {
              credentials: 'include',
          })

          if (!response.ok) {
              setAuth(guestAuth)
              return guestAuth
          }

          const currentAuth = await response.json()
          setAuth(currentAuth)
          return currentAuth
      } catch {
          setAuth(guestAuth)
          return guestAuth
      }
    }

    const denyUnauthorizedPage = (currentAuth) => {
      if (!adminOnlyPage) {
          setAccessDenied(false)
          return false
      }

      if (!currentAuth.isAdmin) {
          setAccessDenied(true)
          return true
      }

      setAccessDenied(false)
        return false
    }


    const loadProducts = async () => {
      setLoading(true)
      setMessages('')

      try {
          const url = path === '/product-management' ? PRODUCT_MANAGEMENT_API_URL : PRODUCT_LIST_API_URL
          const response = await fetch(url, {
              credentials: 'include',
          })

          if (response.status === 401 || response.status === 403) {
              throw new Error('商品管理には管理者ログインが必要です。')
          }

          if (!response.ok) {
              throw new Error(`商品一覧の取得に失敗しました。status: ${response.status}`)
          }

          setProducts(await response.json())
      } catch (error) {
        if (error instanceof TypeError) {
            setMessages('Spring Boot APIに接続できません。バックエンドが起動しているか確認してください。')
            return
        }

        setMessages(error.message)
    } finally {
        setLoading(false)
    }
  }


    const createProduct = async (product) => {
        setMessages('')

        try {
            const response = await fetch(PRODUCT_REGISTRATION_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(product),
            })

            if (response.status === 401 || response.status === 403) {
                throw new Error('商品登録には管理者ログインが必要です。')
            }

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(
                    errorData.message || `商品登録に失敗しました。status: ${response.status}`
                )
            }

            window.location.href = '/product-management?'

        } catch (error) {
            if (error instanceof TypeError) {
                setMessages('Spring Boot APIに接続できません。バックエンドが起動しているか確認してください。')
                return
            }

            setMessages(error.message)
        }
    }
    
    const togglePublished = async (product) => {
        setMessages('')

        try {
            const action = product.published ? 'hide' : 'publish'

            const response = await fetch(
                `${PRODUCT_MANAGEMENT_API_URL}/${product.id}/${action}`,
                {
                    method: 'POST',
                    credentials: 'include',
                }
            )

            if (response.status === 401 || response.status === 403) {
                throw new Error('公開 / 非公開の切り替えには管理者ログインが必要です。')
            }

            if (!response.ok) {
                throw new Error(`公開状態の更新に失敗しました。status: ${response.status}`)
            }

            await loadProducts()

        } catch (error) {
            if (error instanceof TypeError) {
                setMessages('Spring Boot APIに接続できません。バックエンドが起動しているか確認してください。')
                return
            }

            setMessages(error.message)
        }
    }

    const deleteProduct = async (product) => {
        setMessages('')

        // 削除前に確認
        if (!window.confirm(`「${product.name}」を削除してもよろしいですか？`)) {
            return
        }

        try {
            const response = await fetch(
                `${PRODUCT_DELETE_API_URL}/${product.id}`,
                {
                    method: 'DELETE',
                    credentials: 'include',
                }
            )

            if (response.status === 401 || response.status === 403) {
                throw new Error('商品削除には管理者ログインが必要です。')
            }

            if (!response.ok) {
                throw new Error(`商品削除に失敗しました。status: ${response.status}`)
            }

            await loadProducts()

            setMessages('商品を削除しました。')

        } catch (error) {
            if (error instanceof TypeError) {
                setMessages('Spring Boot APIに接続できません。バックエンドが起動しているか確認してください。')
                return
            }

            setMessages(error.message)
        }
    }

  const logout = async (event) => {
  event.preventDefault()

    try {
      await fetch(LOGOUT_URL, {
        method: 'POST',
        credentials: 'include',
      })
    }finally{
     window.location.href = '/login?logout='
    }
  }

  useEffect(() => {
    const initializePage = async () => {
      const currentAuth =await loadAuth()

      if (path === '/login' || denyUnauthorizedPage(currentAuth)){
        return
      }

      if (path !== '/product-registration'){
        await loadProducts()
      }
    }
        initializePage()
  },[path])

 if (path === '/login'){
   return <LoginPage auth={auth} />
 }

 if (accessDenied){
  return <AccessDeniedPage auth={auth} onLogout={logout}/>
 }

  return (
      <>
       <Header auth={auth} onLogout={logout} />
       <main className={path === '/product-registration' ? 'container narrow' : 'container'}>
          <section className={`page-head ${path === '/product-management' ? 'row' : ''}`}>
            {path === '/product-management' ? (
               <>
                 <div>
                   <h1>{pageTitle}</h1>
                   <p>商品情報を管理するページです．公開　/　非公開を切り替えることができます。</p>
                   {registrationFlag && <p className="notice registration-notice">商品</p> }

                 </div>
                 <a className="button" href="/product-registration">商品を登録する</a>
               </>
            ) : path === '/product-registration' ? (
                <div>
                  <h1>{pageTitle}</h1>
                  <p>商品を登録することができるページです。</p>
                </div>
            ) : (
                <div>
                  <h1>{pageTitle}</h1>
                  <p>商品一覧の公開ページです。</p>
                </div>
            )}
          </section>

          {messages && <p className="alert">{messages}</p>}

          {path ==='/product-registration' ? (
              <ProductRegistration onCreated={createProduct} />
          ) : path === '/product-management' ? (
              <ProductManagement products={products} loading={loading} onTogglePublished={togglePublished} onDeleteProduct={deleteProduct} />
          ) : (
              <ProductList products={products} loading={loading} />
          )}
       </main>
     </>
  )
}

export default App

// function App() {
//   const [count, setCount] = useState(0)
//
//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>
//
//       <div className="ticks"></div>
//
//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>
//
//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }
