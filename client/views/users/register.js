Template.register.events = {
  'submit form': function(e, t){
    e.preventDefault();
    console.log('registering');
    //console.log("writing quote submit post id = " + template.data._id);

    var $email = $(e.target).find('[name=email]').val();
    var $password = $(e.target).find('[name=password]').val();
    var $username = $(e.target).find('[name=username]').val();

    console.log('email: ' + $email + ' | password: ' + $password + ' | username: ' + $username);

    var register = {
      email: $email,
      password: $password,
      username: $username,
      profile: {
        name: $username,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    };

    Accounts.createUser(register, function(err) {
      if (err) {
        MeteorisFlash.set('danger', err.message);
        //throwError(err);
        throw new Meteor.Error(err);
      } else {
        MeteorisFlash.set('success', 'register success');
        Router.go('dashboard');
      }
    });

    return true;
  },
};
