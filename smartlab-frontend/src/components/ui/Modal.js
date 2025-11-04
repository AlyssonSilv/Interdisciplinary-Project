// smartlab-frontend/src/components/ui/Modal.js
import React from 'react';
import styles from './Modal.module.css';

// MODIFICADO: Adicionamos a prop 'zIndex'
const Modal = ({ isOpen, onClose, title, children, maxWidth = '500px', zIndex }) => {
  if (!isOpen) {
    return null;
  }

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    // MODIFICADO: Aplicamos o zIndex no backdrop
    <div 
      className={styles.backdrop} 
      onClick={onClose} 
      style={{ maxWidth: '100%', zIndex }} // Aplicamos zIndex aqui
    >
      {/* 2. Aplicamos o maxWidth dinamicamente via style */}
      <div 
        className={styles.modal} 
        onClick={handleContentClick} 
        style={{ maxWidth: maxWidth }}
      >
        <div className={styles.modalHeader}>
          <h3 className={styles.title}>{title}</h3>
          <button className={styles.closeButton} onClick={onClose} title="Fechar">
            &times;
          </button>
        </div>
        <div className={styles.modalBody}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;