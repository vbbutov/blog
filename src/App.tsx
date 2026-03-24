import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Sidebar } from './components/common/Sidebar'
import { Header } from './components/common/Header'
import { Blog } from './components/pages/Blog'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Profile } from './components/pages/Profile'
import { Chats } from './components/pages/Chats'
import { Music } from './components/pages/Music'
import { NotFound } from './components/pages/NotFound'
import { Photos } from './components/pages/Photo'
import { Auth } from './components/pages/Auth'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Header></Header>
        <Sidebar></Sidebar>
        <Routes>
          <Route path='/login' element={<Auth />}></Route>
          <Route path='/blog' element={<Blog></Blog>}></Route>
          <Route path='/profile' element={<Profile />}></Route>
          <Route path='/chats' element={<Chats />}></Route>
          <Route path='/music' element={<Music />}></Route>
          <Route path='/photos' element={<Photos />}></Route>
          <Route path='*' element={<NotFound />}></Route>
        </Routes>
        {/* <Blog></Blog> */}
      </BrowserRouter>

    </>
    //   <>
    //     <section id="center">
    //       <div className="hero">
    //         <img src={heroImg} className="base" width="170" height="179" alt="" />
    //         <img src={reactLogo} className="framework" alt="React logo" />
    //         <img src={viteLogo} className="vite" alt="Vite logo" />
    //       </div>
    //       <div>
    //         <h1>Get started</h1>
    //         <p>
    //           Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
    //         </p>
    //       </div>
    //       <button
    //         className="counter"
    //         onClick={() => setCount((count) => count + 1)}
    //       >
    //         Count is {count}
    //       </button>
    //     </section>

    //     <div className="ticks"></div>

    //     <section id="next-steps">
    //       <div id="docs">
    //         <svg className="icon" role="presentation" aria-hidden="true">
    //           <use href="/icons.svg#documentation-icon"></use>
    //         </svg>
    //         <h2>Documentation</h2>
    //         <p>Your questions, answered</p>
    //         <ul>
    //           <li>
    //             <a href="https://vite.dev/" target="_blank">
    //               <img className="logo" src={viteLogo} alt="" />
    //               Explore Vite
    //             </a>
    //           </li>
    //           <li>
    //             <a href="https://react.dev/" target="_blank">
    //               <img className="button-icon" src={reactLogo} alt="" />
    //               Learn more
    //             </a>
    //           </li>
    //         </ul>
    //       </div>
    //       <div id="social">
    //         <svg className="icon" role="presentation" aria-hidden="true">
    //           <use href="/icons.svg#social-icon"></use>
    //         </svg>
    //         <h2>Connect with us</h2>
    //         <p>Join the Vite community</p>
    //         <ul>
    //           <li>
    //             <a href="https://github.com/vitejs/vite" target="_blank">
    //               <svg
    //                 className="button-icon"
    //                 role="presentation"
    //                 aria-hidden="true"
    //               >
    //                 <use href="/icons.svg#github-icon"></use>
    //               </svg>
    //               GitHub
    //             </a>
    //           </li>
    //           <li>
    //             <a href="https://chat.vite.dev/" target="_blank">
    //               <svg
    //                 className="button-icon"
    //                 role="presentation"
    //                 aria-hidden="true"
    //               >
    //                 <use href="/icons.svg#discord-icon"></use>
    //               </svg>
    //               Discord
    //             </a>
    //           </li>
    //           <li>
    //             <a href="https://x.com/vite_js" target="_blank">
    //               <svg
    //                 className="button-icon"
    //                 role="presentation"
    //                 aria-hidden="true"
    //               >
    //                 <use href="/icons.svg#x-icon"></use>
    //               </svg>
    //               X.com
    //             </a>
    //           </li>
    //           <li>
    //             <a href="https://bsky.app/profile/vite.dev" target="_blank">
    //               <svg
    //                 className="button-icon"
    //                 role="presentation"
    //                 aria-hidden="true"
    //               >
    //                 <use href="/icons.svg#bluesky-icon"></use>
    //               </svg>
    //               Bluesky
    //             </a>
    //           </li>
    //         </ul>
    //       </div>
    //     </section>

    //     <div className="ticks"></div>
    //     <section id="spacer"></section>
    //   </>
  )
}



export default App
