Template.recover.helpers({


});

Template.recover.events = {
  'submit #recovery-form': function(e, t){
    e.preventDefault();

    var $email = $(e.target).find('[name=recovery-email]').val();

    Accounts.forgotPassword({email: $email}, function(error){
      if(error){
        MeteorisFlash.set('danger', 'Unable to send reset link');
      } else {
        MeteorisFlash.set('success', 'Reset Password instructions sent!  Please check your inbox');
      }

    });
    return true;
  }
};
