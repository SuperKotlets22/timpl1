import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const Detail = () => {
  const { id } = useParams();
  const[incident, setIncident] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/incidents/${id}`)
      .then(res => setIncident(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!incident) return <div>Загрузка...</div>;

  return (
    <div>
      <h3>Детали инцидента #{incident.id}</h3>
      <p><strong>Место:</strong> {incident.location}</p>
      <p><strong>Тип угрозы:</strong> {incident.type}</p>
      <p><strong>Уровень опасности:</strong> {incident.level}</p>
      <p><strong>Текущий статус:</strong> {incident.status}</p>
      <p><strong>Ответственный сотрудник:</strong> {incident.reporter}</p>
      <br/>
      <Link to="/"><button>Назад к списку</button></Link>
    </div>
  );
};
export default Detail;
