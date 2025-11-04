// smartlab-frontend/src/components/ui/ConfirmModal.js
import React from 'react';
import Modal from './Modal';
import styles from './ConfirmModal.module.css';
import commonStyles from '../../styles/Common.module.css';

const ConfirmModal = ({ 
  isOpen, 
  title, 
  message, 
  onConfirm, 
  onCancel, 
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  confirmButtonType = 'delete' // 'delete' ou 'approve' para mudar a cor
}) => {

  // Define a classe do botão de confirmação com base no tipo
  const confirmClass = confirmButtonType === 'delete' 
    ? commonStyles.deleteButton 
    : commonStyles.approveButton;

  return (
    <Modal isOpen={isOpen} onClose={onCancel} title={title || 'Confirmação'}>
      <div className={styles.container}>
        <p className={styles.message}>{message}</p>
        <div className={styles.buttonGroup}>
          <button 
            onClick={onCancel} 
            className={`${commonStyles.buttonBase} ${commonStyles.cancelButton}`}
            style={{ backgroundColor: 'var(--text-color-muted)', color: 'white' }}
          >
            {cancelText}
          </button>
          <button 
            onClick={onConfirm} 
            className={`${commonStyles.buttonBase} ${confirmClass}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmModal;