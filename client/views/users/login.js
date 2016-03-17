Template.usersLogin.events = {
  'submit form': function(e, t){
    e.preventDefault();

    var $email = $(e.target).find('[name=email]').val();
    var $password = $(e.target).find('[name=password]').val();
    
    Meteor.loginWithPassword($email, $password, function(err) {

      if (err) {
        MeteorisFlash.set('danger', err.message);
      } else {
        MeteorisFlash.set('success', 'login success');

        if (Meteor.users.findOne({_id: Meteor.userId()}).profile.hasWriting) {

            //Router.go('dashboard');
          Router.go('oppsIndex');

        } else {
            Router.go('actorsIndex');

        }

      }
    });

    return true;
  },
};
