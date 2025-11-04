// smartlab-frontend/src/components/forms/PeripheralForm.js
import React, { useState } from 'react';

const PeripheralForm = ({ peripheral, onSave, onCancel, commonStyles }) => {
    // A lógica de estado (useState) permanece a mesma
    const [name, setName] = useState(peripheral?.name || '');
    const [description, setDescription] = useState(peripheral?.description || '');
    const [quantity, setQuantity] = useState(peripheral?.quantity || '');

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave({ id: peripheral?.id, name, description, quantity: parseInt(quantity, 10) });
    };

    return (
      // 1. REMOVEMOS o <div> container e o <h4> título
      
      // 2. Adicionamos style={{marginTop: 0}} para o formulário
      <form onSubmit={handleSubmit} className={commonStyles.form} style={{marginTop: 0}}>
        <div className={commonStyles.formGroup}>
          <label className={commonStyles.label}>Nome:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className={commonStyles.input} />
        </div>
        <div className={commonStyles.formGroup}>
          <label className={commonStyles.label}>Descrição:</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} className={commonStyles.textarea} />
        </div>
        <div className={commonStyles.formGroup}>
          <label className={commonStyles.label}>Quantidade:</label>
          <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} required min="1" className={commonStyles.input} />
        </div>
        <div className={commonStyles.buttonGroup}>
          <button type="submit" className={commonStyles.submitButton}>Salvar</button>
          <button type="button" onClick={onCancel} className={commonStyles.cancelButton}>Cancelar</button>
        </div>
      </form>
    );
};

export default PeripheralForm;