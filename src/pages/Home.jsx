import Header from '../components/header';
import Footer from '../components/footer';

function Home(){
    return(
        <>
        <div>
            <Header/>
            <p className='text-6xl font-bold'>this is home page</p>
            <Footer/>
        </div>
        </>
    );
}
export default Home;