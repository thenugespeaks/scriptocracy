Template.emailsubscription.helpers({
  userId: function() {

    return Meteor.userId();

  },
  isChecked: function(){
    var docChecked = Meteor.users.find({_id: Meteor.userId()}, {emailSubscription: 1});

    docChecked.forEach(function (docChecked) {
      console.log('isChecked = ' + docChecked.emailSubscription);

      Meteor.defer(function() {
        if (docChecked.emailSubscription) {

          $('.onoffemail').prop('checked', true);

          console.log("checked");

        }else if (docChecked.emailSubscription == false) {

          $('.onoffemail').prop('checked', false);
          console.log("unchecked");
        }else if (docChecked.emailSubscription == undefined)
          {
            //default user setting on
            console.log("undefined");
            $('.onoffemail').prop('checked', true);
          }
      });

    });
  }
});


Template.emailsubscription.events({
  'click .onoffemail': function(e) {
    //e.preventDefault();
    var mode = $(e.target).is(':checked');
    console.log("onoff click: " + mode + " and id = " + Meteor.userId());
    Meteor.call('toggleEmailSubscription', Meteor.userId(), mode);
    return true;
  }
});
