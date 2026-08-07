
import './App.css';
import Accordian from './components/accordian';
import ImageSlider from './components/image-slider';
import LightDarkMode from './components/light-dark-mode';
import LoadMoreData from './components/load-more-data';
import QRCodeGenerator from './components/qr-code-generator';
import RandomColor from './components/random-color';
import ScrollIndicator from './components/scroll-indicator';
import StarRating from './components/star-rating';
import TreeView from './components/tree-view';
import { menus } from './components/tree-view/data';
import UseFetchHookTest from './components/use-fetch/test';

function App() {
    return(
        <div className='App'>

            {/*Accordian component */ }
            {/*<Accordian /> */}

            {/* Random color componet*/}
            {/* <RandomColor /> */}

            {/* star- rating*/}
            { /*<StarRating noOfStars = {10} /> */}

            {/* image slider*/}

            { /*<ImageSlider url={'https://picsum.photos/v2/list'} limit={10} page={1} /> */ }

            {/* load-more-data */}
            { /* <LoadMoreData /> */}

            {/* Tree view componet/ menu Ui componet / recursive navigation menu */}

            {/* <TreeView menus={menus} /> */}

            {/* QR-Code -generator */}
           { /* <QRCodeGenerator /> */}

            {/* light and dark theme switch */}

            {/*<LightDarkMode /> */}

            {/*scroll-indicator */}

            {/*<ScrollIndicator  url={"https://dummyjson.com/products?limit=100"}/>*/}

            {/* useFetch - custom Hook */}

            <UseFetchHookTest />

        </div>
    );
}

export default App
