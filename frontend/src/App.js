// import './App.css';
// import Navbar from'./components/Navbar/Navbar';


// import { BrowserRouter,Routes,Route } from 'react-router-dom';
// import ShopCategory from './pages/ShopCategory';
// import Product from './pages/Product';
// import LoginSignup from './pages/LoginSignup';
// import Shop from './pages/Shop';
// // import Cart from './pages/Cart';
// import Footer from './components/Footer/Footer';
// import men_banner from './components/Assets/banner_mens.png'
// import women_banner from './components/Assets/banner_women.png'
// import kid_banner from './components/Assets/banner_kids1.png'
// import CartItem from './components/CartIems/CartItems';
// import Login from "./pages/Login";            



// function App() {
//   return (
//     <div>
//       <BrowserRouter>
//       <Navbar/>

//       <Routes>
//         <Route path='/' element={<Shop />}/>
//         <Route path='/mens' element={<ShopCategory key="men" banner={men_banner} category="men"/>}/>
//         <Route path='/womens' element={<ShopCategory key="women" banner={women_banner} category="women"/>}/>
//         <Route path='/kids' element={<ShopCategory key="kid" banner={kid_banner} category="kid"/>}/>
//         <Route path="/product" element={<Product />}>
//         <Route path=':productId' element={<Product />}/>
//         <Route path="/" element={<Navigate to="/signup" replace />} />
      
//         </Route>
//         <Route path='/cart' element={<CartItem />}/>
//         <Route path='/login' element={<LoginSignup/>}/>
//       </Routes>
//       <Footer  />
//       </BrowserRouter>
//     </div>
//   );
// }

// export default Appu 
//  ;
import './App.css';
import Navbar from './components/Navbar/Navbar';
import { BrowserRouter, Routes, Route, Navigate }  from 'react-router-dom';   // ✅ v6 syntax
import ShopCategory from './pages/ShopCategory';
import Product from './pages/Product';
import LoginSignup from './pages/LoginSignup';
import Shop from './pages/Shop';
import Footer from './components/Footer/Footer';
import men_banner from './components/Assets/banner_mens.png';
import women_banner from './components/Assets/banner_women.png';
import kid_banner from './components/Assets/banner_kids1.png';
// import CartItem from './components/CartIems/CartItems';
import CartItem from './components/CartIems/CartItems'
import Login from './pages/Login';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* Home */}
          <Route path='/' element={<Shop />} />

          {/* Categories */}
          <Route path='/mens' element={<ShopCategory key="men" banner={men_banner} category="men" />} />
          <Route path='/womens' element={<ShopCategory key="women" banner={women_banner} category="women" />} />
          <Route path='/kids' element={<ShopCategory key="kid" banner={kid_banner} category="kid" />} />

          {/* Product */}
          <Route path="/product" element={<Product />}>
            <Route path=':productId' element={<Product />} />
          </Route>

          {/* Cart */}
          <Route path='/cart' element={<CartItem />} />

          {/* Login & Signup */}
          <Route path='/loginsignup' element={<Login />} />
          <Route path='/login' element={<LoginSignup />} />

          {/* Fallback - Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
