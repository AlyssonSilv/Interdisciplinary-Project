// smartlab-frontend/src/components/forms/LaboratoryForm.js
import React, { useState } from 'react';

const LaboratoryForm = ({ lab, onSave, onCancel, commonStyles }) => {
    // A lógica de estado (useState) permanece a mesma
    const [name, setName] = useState(lab?.name || '');
    const [description, setDescription] = useState(lab?.description || '');
    const [capacity, setCapacity] = useState(lab?.capacity || '');
    const [location, setLocation] = useState(lab?.location || '');

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave({ id: lab?.id, name, description, capacity: parseInt(capacity, 10), location });
    };

    return (
      // 1. REMOVEMOS o <div> container e o <h4> título
      // O Modal agora cuida disso.
      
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
          <label className={commonStyles.label}>Capacidade:</label>
          <input type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} required min="1" className={commonStyles.input} />
        </div>
        <div className={commonStyles.formGroup}>
          <label className={commonStyles.label}>Localização:</label>
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} className={commonStyles.input} />
        </div>
        <div className={commonStyles.buttonGroup}>
          <button type="submit" className={commonStyles.submitButton}>Salvar</button>
          <button type="button" onClick={onCancel} className={commonStyles.cancelButton}>Cancelar</button>
        </div>
      </form>
    );
};

export default LaboratoryForm;