import InicioMater from './InicioMater';
import PergMater from './PergMater';
import FimMater from './FimMater'

function Material(){
    return(
        <>
        <div className='material'>
            <InicioMater />
            <PergMater />
            <FimMater />
            <Material />
        </div>
        </>
    );
}

export default Material;