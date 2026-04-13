import { useState } from 'react';

function CampoDigitacao() {
    const [termo, setTermo] = useState('');

    return (
        <div>
            <h1>{termo}</h1>
            <input type='text' value={termo} onChange={(e) => setTermo(e.target.value)} />
        </div>
    );
}

export default CampoDigitacao;
