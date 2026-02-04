import { useState, useEffect } from 'react';
import MainLayout from './components/layout/MainLayout';
import Header from './components/common/Header';
import NewsGrid from './components/news/NewsGrid';

function App() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8081/api/news/v1/items')
      .then(res => res.json())
      .then(data => {
        setNews(data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <MainLayout>
      <Header />
      {loading ? (
        <div style={{color: '#888'}}>뉴스를 불러오고 있습니다...</div>
      ) : (
        <NewsGrid newsList={news} />
      )}
    </MainLayout>
  );
}

export default App;