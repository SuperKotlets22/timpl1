import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [incidents, setIncidents] = useState([]);
  const[loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  },[]);

  const loadData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/incidents');
      setIncidents(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Ошибка загрузки:", error);
    }
  };

  const deleteIncident = async (id) => {
    if(window.confirm("Удалить запись об инциденте?")) {
      await axios.delete(`http://localhost:5000/incidents/${id}`);
      loadData(); // Обновляем список
    }
  };

  if (loading) return <div>Загрузка данных безопасности...</div>;

  return (
    <div>
      <h3>Журнал инцидентов (ТЦ, Вокзалы, Аэропорты)</h3>
      <Link to="/add"><button style={{ marginBottom: '15px' }}>+ Зарегистрировать инцидент</button></Link>
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Объект</th>
            <th>Тип угрозы</th>
            <th>Уровень</th>
            <th>Статус</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map(inc => (
            <tr key={inc.id}>
              <td>{inc.location}</td>
              <td>{inc.type}</td>
              <td style={{ color: inc.level === 'High' ? 'red' : 'black' }}>{inc.level}</td>
              <td>{inc.status}</td>
              <td>
                <Link to={`/detail/${inc.id}`}><button>Досье</button></Link>
                <Link to={`/edit/${inc.id}`}><button style={{ marginLeft: '5px' }}>Изменить</button></Link>
                <button onClick={() => deleteIncident(inc.id)} style={{ marginLeft: '5px', color: 'red' }}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Home;
