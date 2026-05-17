import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const Form = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    location: '', type: '', level: 'Low', status: 'Открыт', reporter: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/incidents/${id}`)
        .then(res => setFormData(res.data))
        .catch(err => console.error(err));
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.location || !formData.type) {
        setError('Заполните обязательные поля: Место и Тип угрозы!');
        return;
    }

    const apiCall = id 
      ? axios.put(`http://localhost:5000/incidents/${id}`, formData)
      : axios.post('http://localhost:5000/incidents', formData);

    apiCall
      .then(() => navigate('/'))
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h3>{id ? 'Редактирование инцидента' : 'Регистрация нового инцидента'}</h3>
      {error && <p style={{color: 'red'}}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', width: '300px', gap: '10px' }}>
        <input name="location" placeholder="Место (напр. ТЦ Рио)" value={formData.location} onChange={handleChange} />
        <input name="type" placeholder="Тип угрозы" value={formData.type} onChange={handleChange} />
        <select name="level" value={formData.level} onChange={handleChange}>
          <option value="Low">Низкий (Low)</option>
          <option value="Medium">Средний (Medium)</option>
          <option value="High">Высокий (High)</option>
        </select>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Открыт">Открыт</option>
          <option value="В работе">В работе</option>
          <option value="Закрыт">Закрыт</option>
        </select>
        <input name="reporter" placeholder="ФИО сотрудника" value={formData.reporter} onChange={handleChange} />
        <button type="submit">Сохранить</button>
      </form>
    </div>
  );
};
export default Form;
