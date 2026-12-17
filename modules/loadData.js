// Возвращает { data, isLoading, error }.
// onUpdate (необязательно) вызывается при каждом изменении состояния — так видно isLoading: true.
async function loadData(url, onUpdate = () => {}) {
  const state = { data: [], isLoading: true, error: null };
  onUpdate({ ...state });

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.data = await response.json();
  } catch (error) {
    state.error = error;
  } finally {
    state.isLoading = false;
  }

  onUpdate({ ...state });
  return state;
}

module.exports = { loadData };
