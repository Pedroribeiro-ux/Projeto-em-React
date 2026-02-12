import React from 'react';
import './index.css';
import logo from './assets/logo-uninassau.png';

function App() {
  return (
    <div>
      <header>
        <div className="divh">
          <img src={logo} alt="Logo da Uninassau" className="logo" />
        </div>
      </header>
      <main>
        <form>
          <label htmlFor="curso">Curso:</label>
          <select id="curso" name="curso" required>
            <option value="">Selecione um curso</option>
            <option>Administração</option>
            <option>Análise e Desenvolvimento de Sistemas</option>
            <option>Arquitetura e Urbanismo</option>
            <option>Biomedicina</option>
            <option>Ciências Contábeis</option>
            <option>Direito</option>
            <option>Educação Física</option>
            <option>Enfermagem</option>
            <option>Engenharia Civil</option>
            <option>Farmácia</option>
            <option>Fisioterapia</option>
            <option>Gastronomia</option>
            <option>Jornalismo</option>
            <option>Marketing</option>
            <option>Medicina</option>
            <option>Medicina Veterinária</option>
            <option>Nutrição</option>
            <option>Odontologia</option>
            <option>Pedagogia</option>
            <option>Psicologia</option>
            <option>Radiologia</option>
            <option>Serviço Social</option>
            <option>Sistemas de Informação</option>
            <option>Terapia Ocupacional</option>
          </select>
          <div className="estrelas">
            <input type="radio" name="rating" id="star1" value="1" />
            <label htmlFor="star1" className="star"></label>

            <input type="radio" name="rating" id="star2" value="2" />
            <label htmlFor="star2" className="star"></label>

            <input type="radio" name="rating" id="star3" value="3" />
            <label htmlFor="star3" className="star"></label>

            <input type="radio" name="rating" id="star4" value="4" />
            <label htmlFor="star4" className="star"></label>

            <input type="radio" name="rating" id="star5" value="5" />
            <label htmlFor="star5" className="star"></label>
          </div>
          <textarea
            name="mensagem"
            placeholder="Digite sua mensagem..."
            minLength="20"
            required
          ></textarea>
          <button type="submit">Enviar</button>
        </form>
      </main>
    </div>
  );
}

export default App;
