// smartlab-frontend/src/components/ui/Modal.js
import React from 'react';
import styles from './Modal.module.css';

// 1. Adicionamos a prop 'maxWidth' e definimos um padrão
const Modal = ({ isOpen, onClose, title, children, maxWidth = '500px' }) => {
  if (!isOpen) {
    return null;
  }

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className={styles.backdrop} onClick={onClose}>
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