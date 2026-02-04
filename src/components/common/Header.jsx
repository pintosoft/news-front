import styles from './Header.module.css';
import logo from '../../assets/images/logo.svg'; // 👈 이미지 불러오기

const Header = () => {
  return (
    <header className={styles.header}>
      {/* 로고 이미지 */}
      <img src={logo} alt="News Bite" className={styles.logo} />
      
    </header>
  );
};

export default Header;