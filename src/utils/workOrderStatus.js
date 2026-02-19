const { WORK_ORDER_STATUS } = require('../models/WorkOrder');

const STATUS_FLOW = {
  [WORK_ORDER_STATUS.RECIBIDA]: [WORK_ORDER_STATUS.DIAGNOSTICO, WORK_ORDER_STATUS.CANCELADA],
  [WORK_ORDER_STATUS.DIAGNOSTICO]: [WORK_ORDER_STATUS.EN_PROCESO, WORK_ORDER_STATUS.CANCELADA],
  [WORK_ORDER_STATUS.EN_PROCESO]: [WORK_ORDER_STATUS.LISTA, WORK_ORDER_STATUS.CANCELADA],
  [WORK_ORDER_STATUS.LISTA]: [WORK_ORDER_STATUS.ENTREGADA, WORK_ORDER_STATUS.CANCELADA],
  [WORK_ORDER_STATUS.ENTREGADA]: [], // No se puede cambiar desde ENTREGADA
  [WORK_ORDER_STATUS.CANCELADA]: [] // No se puede cambiar desde CANCELADA
};

function isValidTransition(currentStatus, newStatus) {
  // No se permite cancelar desde ENTREGADA
  if (currentStatus === WORK_ORDER_STATUS.ENTREGADA) {
    return false;
  }

  // Se permite CANCELADA desde cualquier estado excepto ENTREGADA
  if (newStatus === WORK_ORDER_STATUS.CANCELADA) {
    return currentStatus !== WORK_ORDER_STATUS.ENTREGADA;
  }

  // Verificar transición válida según el flujo
  const allowedStatuses = STATUS_FLOW[currentStatus] || [];
  return allowedStatuses.includes(newStatus);
}

function getStatusTransitionError(currentStatus, newStatus) {
  if (currentStatus === WORK_ORDER_STATUS.ENTREGADA) {
    return 'No se puede modificar una orden que ya fue entregada';
  }

  if (currentStatus === WORK_ORDER_STATUS.CANCELADA) {
    return 'No se puede modificar una orden cancelada';
  }

  if (newStatus === WORK_ORDER_STATUS.CANCELADA) {
    return null; // Siempre permitido excepto desde ENTREGADA
  }

  const allowedStatuses = STATUS_FLOW[currentStatus] || [];
  if (!allowedStatuses.includes(newStatus)) {
    return `Transición inválida. Desde ${currentStatus} solo se puede cambiar a: ${allowedStatuses.join(', ')}`;
  }

  return null;
}

module.exports = {
  isValidTransition,
  getStatusTransitionError,
  STATUS_FLOW
};
