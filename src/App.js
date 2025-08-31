import logo from './logo.svg';
import { Link } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <h1 className="text-3xl font-bold underline text-red-600">안녕하세요, Tailwind CSS!</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-[100px] font-bold text-blue-600 mb-2">Hello, Tailwind!</h1>
        <p className="text-gray-700 mb-4">지금부터 다양한 Tailwind CSS 유틸리티 클래스를 자유롭게 사용할 수 있어요.</p>
        <button className="bg-red-500 text-white py-2 px-4 rounded hover:bg-blue-700 transition">테일윈드 테스트 버튼</button>
      </div>
      <p className='p-40'>
      <a href="/tw_flex.html" className="text-lg font-bold text-red-600" target="_blank" rel="noopener noreferrer">
          테일윈드 연습1
        </a>
      </p>

    </div>
  );
}

export default App;
