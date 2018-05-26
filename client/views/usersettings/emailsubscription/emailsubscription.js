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
  hasWritingTools: function() {
		if (Meteor.user()){
			return Meteor.users.findOne({_id: Meteor.userId()}).profile.hasWritingTools;
		} else { return false;}
	},
  isChecked: function(){

    var docChecked = Meteor.users.findOne({_id: Meteor.userId()},
                        {
                            'profile.emailSubscription': 1,
                            'profile.weeklyOppsReport': 1,
                            'profile.dailyOppsReport': 1,
                            'profile.weeklyActorReport': 1,
                            'profile.dailyWritingEmail': 1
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

                if (docChecked.profile.dailyWritingEmail) {
                  $('.onoff-daily-writing-email').prop('checked', true);
                }else if (docChecked.profile.dailyWritingEmail == false) {
                  $('.onoff-daily-writing-email').prop('checked', false);
                }else if (docChecked.profile.dailyWritingEmail == undefined)
                  {//default user setting on
                    $('.onoff-daily-writing-email').prop('checked', false);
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
    'click .onoff-daily-writing-email': function(e) {
      //e.preventDefault();
      var mode = $(e.target).is(':checked');
      Meteor.call('toggleDailyWritingEmail', Meteor.userId(), mode);
      return true;
    },
});
