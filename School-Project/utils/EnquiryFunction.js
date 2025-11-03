 function redirectToWhatsApp() {
    const message = "Hi, I’m looking for details about admissions. Could you please help me with the procedure and eligibility?"; 
   const whatsappNumber = "917010358772";
    const url = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}&t=${Date.now()}`;
    window.location.href = url;
      
  }


  export default redirectToWhatsApp;