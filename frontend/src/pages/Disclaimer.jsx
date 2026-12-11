import React from "react";
const textualStyle={
    maxWidth: "900px",
    margin: "0 auto",
    padding: "40px",
   backgroundColor: "#18181b",
    borderRadius: "16px",
    border:'1px solid rgba(255, 255, 255, 0.05)',
    lineHeight: "1.8",
    color: "#a1a1aa",
};
const Disclaimer = () => {
    return (
        <div style={textualStyle}>
            <h2 style={{color:'#fff',marginBottom:'20px',borderBottom:'1px solid rgba(255,255,255,0.1)',paddingBottom:'15px'}}>Legal & Site Disclaimer</h2>

            <p style={{marginBottom:'20px'}}>
                The information, visuals, product descriptions, pricing details, and overall presentation displayed on this website are provided for general informational purposes only.
            </p>

            <h4 style={{color:'#f97316',marginTop:'25px',marginBottom:'10px'}}>1. Accuracy of Materials</h4>
            <p style={{marginBottom:'15px'}}>
                While we strive to keep the content accurate and up to date, some product images, descriptions, layouts, and specifications may be illustrative, promotional, or representative only. Product listings may not always reflect the exact physical item, real-world dimensions, color, or final appearance available at the time of purchase.
            </p>

            <h4 style={{color:'#f97316',marginTop:'25px',marginBottom:'10px'}}>2. Product Information</h4>
            <p style={{marginBottom:'15px'}}>
                Product details, pricing, availability, and stock status may change without prior notice. Any content derived from internal systems, databases, or third-party sources should be considered informational and may not always correspond exactly to the final delivered product or service.
            </p>

            <h4 style={{color:'#f97316',marginTop:'25px',marginBottom:'10px'}}>3. Limitation of Liability</h4>
            <p style={{marginBottom:'15px'}}>
                This website is provided on an “as is” basis without guarantees of completeness, accuracy, or reliability. We do not assume responsibility for errors, omissions, outdated information, or any loss arising from reliance on content shown on this platform. We also reserve the right to update, modify, or remove any content at any time without notice.
            </p>

            <h4 style={{color:'#f97316',marginTop:'25px',marginBottom:'10px'}}>4. Third-Party Links</h4>
            <p style={{marginBottom:'15px'}}>
                We may include links to external websites or services for convenience. These third-party platforms are outside our control, and we are not responsible for their content, policies, or business practices.
            </p>
        </div>
    );
};
export default Disclaimer;