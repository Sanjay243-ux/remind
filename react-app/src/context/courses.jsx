
export default function course(){

   
    return(
        <>
        <center><h1>Our Prices</h1></center>
        <div className="main-fareme">
            <div className="card">  
                <h4>Pro Plan</h4>
                <p className='price'>$99/month</p>
                <p>Pro benifits</p>
                <ul>
                    <li>1000+ courses</li>
                    <li>offline access</li>
                    <li>certificates</li>
                    <li>ad free experience</li>
                    <li>24/7 support</li>
                </ul>
                <button>Subscribe</button>
            </div>

             <div className="card" id="card-2"> 
                <div id='highlight'>Popular</div> 
                <h4>Popular Plan</h4>
                <p className='price'>$99/month</p>
                <p>Popular benifits</p>
                <ul>
                    <li>1000+ courses</li>
                    <li>offline access</li>
                    <li>certificates</li>
                    <li>ad free experience</li>
                    <li>24/7 support</li>
                </ul>
                <button>Subscribe</button>
            </div>

             <div className="card">  
                <h4>Premium Plan</h4>
                <p className='price'>$99/month</p>
                <p>Pro benifits</p>
                <ul>
                    <li>1000+ courses</li>
                    <li>offline access</li>
                    <li>certificates</li>
                    <li>ad free experience</li>
                    <li>24/7 support</li>
                </ul>
                <button>Subscribe</button>
            </div>
            </div>
        </>
    );
}