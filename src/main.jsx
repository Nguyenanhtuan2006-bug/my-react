import { createRoot } from 'react-dom/client';
import App from './App.jsx';

const user = {
  name: 'Tuấn',
  age: 20,
};

createRoot(document.getElementById('root')).render(
  <div>
    <h1>{user.name} </h1>
    <p>
      Xin chào {user.name}, tôi có thể giúp gì cho bạn.{user.name} năm nay
      {user.age} tuổi
    </p>
  </div>
);
