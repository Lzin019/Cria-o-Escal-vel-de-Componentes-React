import { useState } from 'react';

function SenhaSecreta() {
    const [senha, setSenha] = useState('');

    return (
        <div>
            <input type='text' value={senha} onChange={(e) => setSenha(e.target.value)} />
            <p style={{ color: senha === 'REACT123' ? 'lime' : 'red' }}>
                {senha === 'REACT123' ? 'Acesso Concedido' : 'Acesso Negado!'}
            </p>
        </div>
    );
}

export default SenhaSecreta;
