import { useState, useMemo } from 'react';
import NewsCard from './NewsCard';
import styles from './NewsGrid.module.css';

const NewsGrid = ({ newsList }) => {
  // 1. 현재 선택된 카테고리 상태 (기본값: '전체')
  const [selectedCategory, setSelectedCategory] = useState('전체');

  // 2. 뉴스 데이터에서 중복 제거된 카테고리 목록 추출
  const categories = useMemo(() => {
    if (!newsList) return ['전체'];
    
    // 뉴스 리스트에서 category만 뽑아서 중복 제거 (Set 사용)
    const uniqueCategories = [...new Set(newsList.map(item => item.category).filter(Boolean))];
    
    // 맨 앞에 '전체' 추가
    return ['전체', ...uniqueCategories];
  }, [newsList]);

  // 3. 선택된 카테고리에 따라 뉴스 필터링
  const filteredNews = useMemo(() => {
    if (selectedCategory === '전체') return newsList;
    return newsList.filter(item => item.category === selectedCategory);
  }, [selectedCategory, newsList]);


  if (!newsList || newsList.length === 0) {
    return <div className={styles.emptyState}>등록된 뉴스가 없습니다.</div>;
  }

  return (
    <div className="w-full">
      
      {/* 🏷️ 카테고리 탭 영역 */}
      <div className={styles.categoryBar}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`${styles.tab} ${selectedCategory === cat ? styles.activeTab : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 📰 뉴스 그리드 영역 (필터링된 결과 보여줌) */}
      <div className={styles.grid}>
        {filteredNews.map((item) => (
          <NewsCard key={item.id} news={item} />
        ))}
      </div>
      
    </div>
  );
};

export default NewsGrid;