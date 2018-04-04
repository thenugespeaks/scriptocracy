Meteor.methods({
    Email: function(data){

        console.log("sendEmail...");
        console.log("sendEmail data = " + data.to + "-" + data.html);

        Email.send({
            to: data.to,
            from: data.from,
            subject: data.subject,
            text: '',
            html: data.html
        });
    }

})
