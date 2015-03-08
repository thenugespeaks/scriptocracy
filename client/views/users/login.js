Template.usersLogin.events = {
  'submit form': function(e, t){
    e.preventDefault();
    console.log('logging in');
    //console.log("writing quote submit post id = " + template.data._id);

    var $email = $(e.target).find('[name=email]').val();
    var $password = $(e.target).find('[name=password]').val();

    console.log('loggin in: ' + $email + ' - ' + $password);

    Meteor.loginWithPassword($email, $password, function(err) {

      console.log('logging in');
      
      if (err) {
        MeteorisFlash.set('danger', err.message);
      } else {
        MeteorisFlash.set('success', 'login success');
        Router.go('dashboard');

      }
    });

    return true;
  },
};
