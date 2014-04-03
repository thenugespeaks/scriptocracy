Meteor.startup(function(){

  //process.env.MAIL_URL = 'smtp://postmaster@sandbox38431.mailgun.org:dnguyen@smtp.mailgun.org:587';
  //process.env.MAIL_URL = 'smtp://postmaster@scriptocracy.net:dnguyen@smtp.mailgun.org:587';
  


  //console.log("process.env.MAIL_URL = " + process.env.MAIL_URL);  
  return true;
    
  });

  // In your server code: define a method that the client can call
  Meteor.methods({
    sendEmail: function (mailFields) {
        console.log("about to send email...");
        check([mailFields.to, mailFields.from, mailFields.subject, mailFields.text, mailFields.html], [String]);

        // Let other method calls from the same client start running,
        // without waiting for the email sending to complete.
        this.unblock();

        Email.send({
            to: mailFields.to,
            from: mailFields.from,
            subject: mailFields.subject,
            text: mailFields.text,
            html: mailFields.html
        });
        console.log("email sent!");
        return true;
    }
  });