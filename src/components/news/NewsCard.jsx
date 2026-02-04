import styles from './NewsCard.module.css';

const NewsCard = ({ news }) => {
  const formattedDate = news.pub_date ? news.pub_date.substring(0, 10) : '';
  const hasAiComment = !!news.ai_comment;

  // 1. [제목 청소] 뒤에 붙은 " - 매체명" 제거
  const cleanTitle = news.title.split(' - ').slice(0, -1).join(' - ') || news.title;

  // 2. [채널명 추출] 
  // 구글 뉴스는 <font> 태그 안에 있고, 일반 뉴스는 author 필드에 있거나 없습니다.
  const extractChannelName = () => {
    // 1순위: HTML 태그에서 추출 (구글 뉴스)
    const match = (news.description || '').match(/<font color="#6f6f6f">(.*?)<\/font>/);
    if (match && match[1]) {
      return match[1];
    }
    // 2순위: 데이터의 author 필드 사용 (GeekNews 등)
    if (news.author) {
      return news.author;
    }
    // 3순위: 기본값
    return 'News';
  };

  // 3. [본문 청소] HTML 태그 제거 및 길이 조절을 위한 텍스트 정제
  const cleanDescription = (htmlString) => {
    return htmlString
      .replace(/<font color="#6f6f6f">.*?<\/font>/g, '') // 매체명 태그 삭제
      .replace(/<\/li>/g, ' ') // 리스트 끝날 때 공백 추가 (글자 붙음 방지)
      .replace(/<[^>]*>?/g, '') // 나머지 HTML 태그 삭제
      .replace(/&nbsp;/g, ' ') // 공백 특수문자 제거
      .replace(/\s+/g, ' ') // 연속된 공백 하나로 줄이기
      .trim();
  };

  // 데이터 준비
  const channelName = extractChannelName();
  const originalText = cleanDescription(news.description || '');
  const aiSummary = news.ai_comment ? news.ai_comment.content : null;
  const imageUrl = news.image_url || null;

  return (
    <article className={styles.card}>
      
      {/* 🖼️ 썸네일 영역 */}
      <div className={styles.thumbnailWrapper}>
        {imageUrl ? (
          <img src={imageUrl} alt="Thumbnail" className={styles.thumbnail} />
        ) : (
          <div className={styles.placeholderThumbnail}>
            <span style={{fontSize: '24px', fontWeight:'bold', color:'#888'}}>
              {channelName.substring(0, 1).toUpperCase()}
            </span>
          </div>
        )}
      </div>

      {/* 📝 텍스트 영역 */}
      <div className={styles.content}>
        
        <div className={styles.textGroup}>
          {/* 제목 */}
          <h2 className={styles.title}>
            <a href={news.link} target="_blank" rel="noopener noreferrer">
              {cleanTitle}
            </a>
          </h2>

          {/* 🤖 AI 코멘트 (있으면 보여줌) */}
          {hasAiComment && (
            <div className={styles.aiCommentBox}>
              <div className={styles.aiIcon} title="AI Summary" />
              <p className={styles.aiText}>{aiSummary}</p>
            </div>
          )}

          {/* 📄 원문 내용 (CSS로 3줄 말줄임 적용됨) */}
          <p className={styles.description}>
            {originalText}
          </p>
        </div>

        {/* 📅 하단 메타 정보 */}
        <div className={styles.meta}>
          <div className={styles.channelIcon} />
          <span className={styles.channelName}>{channelName}</span> 
          <span className={styles.date}>{formattedDate}</span>
        </div>

      </div>
    </article>
  );
};

export default NewsCard;