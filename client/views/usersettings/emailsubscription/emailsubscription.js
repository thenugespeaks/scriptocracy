Template.emailsubscription.helpers({
  userId: function() {

    return Meteor.userId();

  },
  hasWriting: function(){
      return Meteor.users.findOne({_id: Meteor.userId()}).profile.hasWriting;
  },
  hasCasting: function(){
      return Meteor.users.findOne({_id: Meteor.userId()}).profile.hasCasting;
  },
  isChecked: function(){

    var docChecked = Meteor.users.findOne({_id: Meteor.userId()},
                        {
                            'profile.emailSubscription': 1,
                            'profile.weeklyOppsReport': 1,
                            'profile.dailyOppsReport': 1,
                            'profile.weeklyActorReport': 1
                        });

    //docChecked.forEach(function (docChecked) {
      Meteor.defer(function() {
        // if (docChecked.emailSubscription) {
        //   $('.onoffemail').prop('checked', true);
        // }else if (docChecked.emailSubscription == false) {
        //   $('.onoffemail').prop('checked', false);
        // }else if (docChecked.emailSubscription == undefined)
        //   {//default user setting on
        //     $('.onoffemail').prop('checked', false);
        //   }

          if (docChecked.profile.weeklyOppsReport) {
            $('.onoff-weekly-opp-email').prop('checked', true);
          }else if (docChecked.profile.weeklyOppsReport == false) {
            $('.onoff-weekly-opp-email').prop('checked', false);
          }else if (docChecked.profile.weeklyOppsReport == undefined)
            {//default user setting on
              $('.onoff-weekly-opp-email').prop('checked', false);
            }

            if (docChecked.profile.dailyOppsReport) {
              $('.onoff-daily-opp-email').prop('checked', true);
            }else if (docChecked.profile.dailyOppsReport == false) {
              $('.onoff-daily-opp-email').prop('checked', false);
            }else if (docChecked.profile.dailyOppsReport == undefined)
              {//default user setting on
                $('.onoff-daily-opp-email').prop('checked', false);
              }

              if (docChecked.profile.weeklyActorReport) {
                $('.onoff-weekly-actor-email').prop('checked', true);
              }else if (docChecked.profile.weeklyActorReport == false) {
                $('.onoff-weekly-actor-email').prop('checked', false);
              }else if (docChecked.profile.weeklyActorReport == undefined)
                {//default user setting on
                  $('.onoff-weekly-actor-email').prop('checked', false);
                }
      });

    //});
  }
});


Template.emailsubscription.events({
  // 'click .onoffemail': function(e) {
  //   //e.preventDefault();
  //   var mode = $(e.target).is(':checked');
  //   Meteor.call('toggleEmailSubscription', Meteor.userId(), mode);
  //   return true;
  //   },
    'click .onoff-weekly-opp-email': function(e) {
      //e.preventDefault();
      var mode = $(e.target).is(':checked');
      Meteor.call('toggleWeeklyOpps', Meteor.userId(), mode);
      return true;
    },
    'click .onoff-daily-opp-email': function(e) {
      //e.preventDefault();
      var mode = $(e.target).is(':checked');
      Meteor.call('toggleDailyOpps', Meteor.userId(), mode);
      return true;
    },
    'click .onoff-weekly-actor-email': function(e) {
      //e.preventDefault();
      var mode = $(e.target).is(':checked');
      Meteor.call('toggleWeeklyActor', Meteor.userId(), mode);
      return true;
    },
});
