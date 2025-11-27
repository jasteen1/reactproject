import Header from '../components/header';
import Footer from '../components/footer';

function About(){
    return(
        <>
        <div>
            <Header/>
            <p className='text-6xl font-bold'>this is about page</p>
            <Footer/>
        </div>
        </>
    );
}

export default About;