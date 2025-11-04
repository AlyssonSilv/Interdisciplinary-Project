// smartlab-frontend/src/components/dashboard/AdminDashboard.js
import React, { useMemo, useState } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import BookingList from '../ui/BookingList';
import LaboratoryForm from '../forms/LaboratoryForm';
import PeripheralForm from '../forms/PeripheralForm';
import EmptyState from '../ui/EmptyState';
import Modal from '../ui/Modal';
import ConfirmModal from '../ui/ConfirmModal';
import commonStyles from '../../styles/Common.module.css';
import styles from './AdminDashboard.module.css';

const AdminDashboard = ({
  commonStyles,
  icons,
  sectionRefs,
  user,
  dataProps,
  actionProps,
  adminProps,
  uiState,
  theme
}) => {

  // Desestruturação de props
  const {
    stats,
    analyticsData,
    analyticsError,
    pendingBookings,
    allBookings,
    upcomingBookings,
    allLaboratories,
  } = dataProps;
  const { handleApproveRejectBooking, handleDeleteBooking: handleDeleteBookingFromActions } = actionProps;
  const {
    showManageLabs, setShowManageLabs,
    showManagePeripherals, setShowManagePeripherals,
    currentLaboratory, setCurrentLaboratory,
    currentPeripheral, setCurrentPeripheral,
    showLabForm, setShowLabForm,
    showPeripheralForm, setShowPeripheralForm,
    peripheralsOfCurrentLab,
    isPeripheralsLoading,
    handleCreateOrUpdateLab,
    handleDeleteLab,
    handleViewPeripherals,
    handleCreateOrUpdatePeripheral,
    handleDeletePeripheral
  } = adminProps;
  const {
    showAnalyticsSection, setShowAnalyticsSection,
    showPendingBookingsSection, setShowPendingBookingsSection,
    showAllBookingsSection, setShowAllBookingsSection,
    showUpcomingBookingsSection, setShowUpcomingBookingsSection
  } = uiState;
  const { collapseIcon, expandIcon } = icons;

  // Lógica dos Gráficos (Dados)
  const { bookingsOverTimeData, labPopularityData } = useMemo(() => {
    let bookingsOverTimeData = null;
    if (analyticsData?.bookingsOverTime) {
      bookingsOverTimeData = {
        labels: analyticsData.bookingsOverTime.labels,
        datasets: analyticsData.bookingsOverTime.datasets.map(dataset => {
          if (dataset.label.toLowerCase().includes('aprovados')) {
            return { ...dataset, borderColor: 'rgb(39, 174, 96)', backgroundColor: 'rgba(39, 174, 96, 0.5)', fill: true, tension: 0.3, };
          }
          if (dataset.label.toLowerCase().includes('pendentes')) {
            return { ...dataset, borderColor: 'rgb(242, 153, 74)', backgroundColor: 'rgba(242, 153, 74, 0.5)', fill: true, tension: 0.3, };
          }
          return { ...dataset, borderColor: 'rgb(155, 81, 224)', backgroundColor: 'rgba(155, 81, 224, 0.5)', tension: 0.3, };
        }),
      };
    }
    let labPopularityData = null;
    if (analyticsData?.labPopularity) {
      const barColors = [ 'rgba(47, 128, 237, 0.7)', 'rgba(39, 174, 96, 0.7)', 'rgba(242, 153, 74, 0.7)', 'rgba(235, 87, 87, 0.7)', 'rgba(155, 81, 224, 0.7)', 'rgba(86, 204, 242, 0.7)', ];
      const borderColors = [ 'rgb(47, 128, 237)', 'rgb(39, 174, 96)', 'rgb(242, 153, 74)', 'rgb(235, 87, 87)', 'rgb(155, 81, 224)', 'rgb(86, 204, 242)', ];
      labPopularityData = {
        labels: analyticsData.labPopularity.labels,
        datasets: analyticsData.labPopularity.datasets.map(dataset => ({ ...dataset, backgroundColor: barColors, borderColor: borderColors, borderWidth: 1, })),
      };
    }
    return { bookingsOverTimeData, labPopularityData };
  }, [analyticsData]);

  // Lógica dos Gráficos (Cores)
  const chartColors = useMemo(() => {
    if (theme === 'dark') {
      return {
        textColor: '#E5E7EB',
        gridColor: '#374151',
      };
    }
    return {
      textColor: '#1F2933',
      gridColor: 'rgba(0, 0, 0, 0.05)',
    };
  }, [theme]);

  // Funções de salvar formulários (para fechar modais)
  const onSaveLab = async (labData) => {
    await handleCreateOrUpdateLab(labData);
    setShowLabForm(false);
  };

  const onSavePeripheral = async (peripheralData) => {
    await handleCreateOrUpdatePeripheral(peripheralData);
    setShowPeripheralForm(false);
  };

  const closePeripheralModal = () => {
    setShowManagePeripherals(false);
    setCurrentLaboratory(null);
  }

  // Estado e Funções para o Modal de Confirmação
  const [confirmModalState, setConfirmModalState] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const showConfirmModal = (title, message, onConfirm) => {
    setConfirmModalState({ isOpen: true, title, message, onConfirm });
  };

  const closeConfirmModal = () => {
    setConfirmModalState({ isOpen: false, title: '', message: '', onConfirm: () => {} });
  };

  const handleConfirmAction = () => {
    if (confirmModalState.onConfirm) {
      confirmModalState.onConfirm();
    }
    closeConfirmModal();
  };

  // Funções intermediárias que abrem o modal
  const promptDeleteLab = (lab) => {
    showConfirmModal(
      'Desativar Laboratório?',
      `Tem certeza que deseja desativar o laboratório "${lab.name}"?\nIsso o tornará indisponível para novos agendamentos.`,
      () => handleDeleteLab(lab.id)
    );
  };

  const promptDeletePeripheral = (peripheral) => {
    showConfirmModal(
      'Desativar Periférico?',
      `Tem certeza que deseja desativar o periférico "${peripheral.name}"?`,
      () => handleDeletePeripheral(peripheral.id)
    );
  };
  
  const promptDeleteBooking = (bookingId) => {
    showConfirmModal(
      'Deletar Agendamento?',
      'Tem certeza que deseja deletar este agendamento permanentemente? Esta ação não pode ser desfeita.',
      () => handleDeleteBookingFromActions(bookingId) 
    );
  };


  return (
    <>
      {/* Modais de Formulário e Lista de Periféricos */}
      <Modal 
        isOpen={showLabForm} 
        onClose={() => setShowLabForm(false)} 
        title={currentLaboratory ? 'Editar Laboratório' : 'Criar Novo Laboratório'}
        // MODIFICADO: Adicionado zIndex para sobreposição
        zIndex={2001} 
      >
        <LaboratoryForm
          lab={currentLaboratory}
          onSave={onSaveLab}
          onCancel={() => setShowLabForm(false)}
          commonStyles={commonStyles}
        />
      </Modal>

      <Modal 
        isOpen={showPeripheralForm} 
        onClose={() => setShowPeripheralForm(false)} 
        title={currentPeripheral ? 'Editar Periférico' : 'Adicionar Novo Periférico'}
        // MODIFICADO: Adicionado zIndex para sobreposição
        zIndex={2001} 
      >
        <PeripheralForm
          peripheral={currentPeripheral}
          onSave={onSavePeripheral}
          onCancel={() => setShowPeripheralForm(false)}
          commonStyles={commonStyles}
        />
      </Modal>

      <Modal
        isOpen={showManagePeripherals}
        onClose={closePeripheralModal}
        title={`Periféricos de: ${currentLaboratory?.name || 'Laboratório'}`}
        maxWidth="800px"
        // MODIFICADO: Adicionado zIndex base
        zIndex={2000} 
      >
        <div className={styles.managementSection} style={{marginTop: 0, borderTop: 'none'}}>
            {currentLaboratory ? (
              <>
                <button onClick={() => {setShowPeripheralForm(true); setCurrentPeripheral(null);}} className={commonStyles.createButton}>
                  + Adicionar Novo Periférico
                </button>
                
                {isPeripheralsLoading ? (
                  <p className={commonStyles.noDataText}>Carregando periféricos...</p>
                ) : (
                  <ul className={styles.managementList}>
                    {peripheralsOfCurrentLab.length > 0 ? (
                      peripheralsOfCurrentLab.map((peripheral) => (
                        <li key={peripheral.id} className={styles.managementCard}>
                          <div className={styles.cardDetails}>
                            <strong>{peripheral.name}</strong> (ID: {peripheral.id})
                            <div className={styles.description}>{peripheral.description}</div>
                            <div className={styles.meta}>
                              Quantidade: {peripheral.quantity} | Status: {peripheral.active ? <span style={{color: 'var(--success-color)'}}>Ativo</span> : <span style={{color: 'var(--error-color)'}}>Inativo</span>}
                            </div>
                          </div>
                          <div className={styles.cardActions}>
                            <button onClick={() => {setShowPeripheralForm(true); setCurrentPeripheral(peripheral);}} className={commonStyles.editButton}>Editar</button>
                            <button onClick={() => promptDeletePeripheral(peripheral)} className={commonStyles.deleteButton}>Desativar</button>
                          </div>
                        </li>
                      ))
                    ) : (
                      <EmptyState message="Nenhum periférico cadastrado para este laboratório." />
                    )}
                  </ul>
                )}
              </>
            ) : (
              <p className={commonStyles.noDataText}>Laboratório não selecionado.</p>
            )}
        </div>
      </Modal>

      {/* Modal de Confirmação */}
      <ConfirmModal
        isOpen={confirmModalState.isOpen}
        title={confirmModalState.title}
        message={confirmModalState.message}
        onCancel={closeConfirmModal}
        onConfirm={handleConfirmAction}
        confirmText="Sim, Desativar" // Você pode mudar isso se precisar (ex: "Sim, Deletar")
        confirmButtonType="delete"
      />

      {/* ***** INÍCIO DO BLOCO RESTAURADO 1 ***** */}
      {stats && ( 
        <div className={commonStyles.cardContainer}> 
          <div className={commonStyles.card}> 
            <h3>Total de Usuários Ativos</h3> 
            <p className={commonStyles.statNumber}>{stats.totalUsers}</p> 
          </div> 
          <div className={commonStyles.card}> 
            <h3>Total de Laboratórios Ativos</h3> 
            <p className={commonStyles.statNumber}>{stats.totalLaboratories}</p> 
          </div> 
          <div className={commonStyles.card}> 
            <h3>Total de Periféricos Ativos</h3> 
            <p className={commonStyles.statNumber}>{stats.totalPeripherals}</p> 
          </div> 
          <div className={commonStyles.card}> 
            <h3>Total de Agendamentos</h3> 
            <p className={commonStyles.statNumber}>{stats.totalBookings}</p> 
          </div> 
        </div> 
      )}
      {/* ***** FIM DO BLOCO RESTAURADO 1 ***** */}
      
      {/* ***** INÍCIO DO BLOCO RESTAURADO 2 ***** */}
      {/* Área Analítica */}
      <div id="analise" className={commonStyles.section} ref={el => sectionRefs.current['analise'] = el}> 
        <h3 className={commonStyles.sectionTitle}> 
          Área Analítica 
          <button onClick={() => setShowAnalyticsSection(!showAnalyticsSection)} className={commonStyles.toggleSectionButton} > 
            <img 
              src={showAnalyticsSection ? collapseIcon : expandIcon} 
              alt={showAnalyticsSection ? 'Minimizar' : 'Expandir'} 
              className={`${commonStyles.toggleIcon} theme-icon-invert`}
            /> 
          </button> 
        </h3> 
        {showAnalyticsSection && ( 
          <div style={{ paddingTop: '1rem' }}> 
            {analyticsError ? ( <p className={commonStyles.errorMessage}>{analyticsError}</p> ) : analyticsData && bookingsOverTimeData && labPopularityData ? ( 
              <div className={styles.chartsContainer}> 
                <div className={styles.chartWrapper}> 
                  <h4 className={commonStyles.subSectionTitle}>Agendamentos nos Últimos 7 Dias</h4> 
                  <Line 
                    options={{ 
                      responsive: true, 
                      plugins: { 
                        legend: { position: 'top', labels: { color: chartColors.textColor } }, 
                        title: { display: true, text: 'Tendência de Agendamentos', color: chartColors.textColor }, 
                      }, 
                      scales: { 
                        y: { beginAtZero: true, grid: { color: chartColors.gridColor }, ticks: { color: chartColors.textColor } }, 
                        x: { grid: { display: false, }, ticks: { color: chartColors.textColor } } 
                      } 
                    }} 
                    data={bookingsOverTimeData} 
                  /> 
                </div> 
                <div className={styles.chartWrapper}> 
                  <h4 className={commonStyles.subSectionTitle}>Popularidade dos Laboratórios (Últimos 30 dias)</h4> 
                  <Bar 
                    options={{ 
                      responsive: true, 
                      indexAxis: 'y', 
                      plugins: { 
                        legend: { display: false }, 
                        title: { display: true, text: 'Nº de Agendamentos por Laboratório', color: chartColors.textColor }, 
                      }, 
                      scales: { 
                        x: { beginAtZero: true, grid: { color: chartColors.gridColor }, ticks: { color: chartColors.textColor } }, 
                        y: { grid: { display: false, }, ticks: { color: chartColors.textColor } } 
                      } 
                    }} 
                    data={labPopularityData} 
                  /> 
                </div> 
              </div> 
            ) : ( 
              <p className={commonStyles.noDataText}>Carregando dados analíticos...</p> 
            )} 
          </div> 
        )} 
      </div>
      {/* ***** FIM DO BLOCO RESTAURADO 2 ***** */}


      {/* Listas de Agendamento (com botão de deletar atualizado) */}
      <BookingList 
        id="pendentes" 
        title="Agendamentos Pendentes de Aprovação" 
        bookings={pendingBookings} 
        showActions={true} 
        isExpanded={showPendingBookingsSection} 
        onToggleExpand={() => setShowPendingBookingsSection(!showPendingBookingsSection)} 
        sectionRef={el => sectionRefs.current['pendentes'] = el} 
        user={user} 
        handleApproveRejectBooking={handleApproveRejectBooking} 
        handleDeleteBooking={promptDeleteBooking} 
        collapseIcon={collapseIcon} 
        expandIcon={expandIcon} 
      />
      <BookingList 
        id="todos-agendamentos" 
        title="Todos os Agendamentos do Sistema" 
        bookings={allBookings} 
        showActions={true} 
        forAdmin={true} 
        isExpanded={showAllBookingsSection} 
        onToggleExpand={() => setShowAllBookingsSection(!showAllBookingsSection)} 
        sectionRef={el => sectionRefs.current['todos-agendamentos'] = el} 
        user={user} 
        handleApproveRejectBooking={handleApproveRejectBooking} 
        handleDeleteBooking={promptDeleteBooking} 
        collapseIcon={collapseIcon} 
        expandIcon={expandIcon} 
      />
      <BookingList 
        id="proximos-agendamentos" 
        title="Próximos Agendamentos no Sistema" 
        bookings={upcomingBookings} 
        isExpanded={showUpcomingBookingsSection} 
        onToggleExpand={() => setShowUpcomingBookingsSection(!showUpcomingBookingsSection)} 
        sectionRef={el => sectionRefs.current['proximos-agendamentos'] = el} 
        user={user} 
        collapseIcon={collapseIcon} 
        expandIcon={expandIcon} 
      />

      
      {/* SEÇÃO DE GERENCIAMENTO (com botões de delete atualizados) */}
      <div id="gerenciamento" className={commonStyles.section} ref={el => sectionRefs.current['gerenciamento'] = el}>
          <h3 className={commonStyles.sectionTitle}>
              Gerenciamento de Laboratórios
          </h3>
          <div className={commonStyles.buttonGroup}>
            <button
              className={commonStyles.simpleActionButton}
              onClick={() => {
                setShowManageLabs(!showManageLabs);
                setCurrentLaboratory(null);
                setShowLabForm(false);
              }}
            >
              {showManageLabs ? 'Ocultar Gerenciamento de Labs' : 'Gerenciar Laboratórios'}
            </button>
          </div>

          {showManageLabs && (
            <div className={styles.managementSection}>
              <h4 className={commonStyles.subSectionTitle}>Laboratórios Cadastrados</h4>
              <button onClick={() => {setShowLabForm(true); setCurrentLaboratory(null);}} className={commonStyles.createButton}>
                + Criar Novo Laboratório
              </button>

              <ul className={styles.managementList}>
                {allLaboratories.length > 0 ? (
                  allLaboratories.map((lab) => (
                    <li key={lab.id} className={styles.managementCard}>
                      <div className={styles.cardDetails}>
                        <strong>{lab.name}</strong> (ID: {lab.id})
                        <div className={styles.description}>{lab.description}</div>
                        <div className={styles.meta}>
                          Capacidade: {lab.capacity} | Local: {lab.location} | Status: {lab.active ? <span style={{color: 'var(--success-color)'}}>Ativo</span> : <span style={{color: 'var(--error-color)'}}>Inativo</span>}
                        </div>
                      </div>
                      <div className={styles.cardActions}>
                        <button onClick={() => {setShowLabForm(true); setCurrentLaboratory(lab);}} className={commonStyles.editButton}>Editar</button>
                        <button onClick={() => promptDeleteLab(lab)} className={commonStyles.deleteButton}>Desativar</button>
                        <button onClick={() => handleViewPeripherals(lab)} className={commonStyles.viewPeripheralsButton}>Periféricos</button>
                      </div>
                    </li>
                  ))
                ) : (
                  <EmptyState message="Nenhum laboratório cadastrado." />
                )}
              </ul>
            </div>
          )}
        </div>
    </>
  );
};

export default AdminDashboard;