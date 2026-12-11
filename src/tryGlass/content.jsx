import glassData from './dataGlasses.json'
import { useState } from 'react';

export default function Content() {

    const [glassInfo, setGlassInfo] = useState(glassData[0]);
    const staticGlass = glassData[0];

    const renderGlass = () => {
        return glassData.map((glass) => (
               <button key={glass.id} className={getButtonClass(glass.id)} onClick={() => handleSelectGlass(glass)}
                        type="button">
                        <img src={glass.url}  width="100"/>
                </button>
        ))
    }

    const handleSelectGlass = (glass) => {
        setGlassInfo(glass);
    }

    const getButtonClass = (id) => glassInfo.id === id
            ? "glasses-item-shine"
            : "glasses-item"
        


    return (
        <main className="main-content">

            <div className="model-container">

                {/* <!-- Left Model --> */}
                <div className="model-card">
                    <img src="model.jpg" alt="Model with glasses" />
                    <div className="model-glass">
                        <img  src={staticGlass.url} alt="Model with glasses" />
                    </div>
                    <div className="product-info">
                        <h4>{staticGlass.name}</h4>
                        <p>
                            Price: ${staticGlass.price}
                        </p>
                        <p>
                            {staticGlass.desc}
                        </p>
                    </div>
                </div>

                {/* <!-- Right Model --> */}
                <div className="model-card">
                    <img src="model.jpg" alt="Model with dynamic changing glasses" />
                    <div className="model-glass">
                        <img  src={glassInfo.url} alt="Model with glasses" />
                    </div>
                    <div className="product-info">
                        <h4>{glassInfo.name}</h4>
                        <p>
                            Price: ${glassInfo.price}
                        </p>
                        <p>
                            {glassInfo.desc}
                        </p>
                    </div>
                </div>

            </div>

            {/* <!-- Glasses Selection --> */}
            <div className="glasses-selection">
                {renderGlass()}
            </div>

        </main>
  )
}
