//init ssr templates
import { SSR } from 'meteor/meteorhacks:ssr';

console.log("ReportIniti: Meteor.isServer = " + Meteor.isServer);

SSR.compileTemplate('itemHeader', Assets.getText('reportTemplates/itemHeader.html'));
SSR.compileTemplate('emailFooter', Assets.getText('reportTemplates/emailFooter.html'));
SSR.compileTemplate('calenderLink', Assets.getText('reportTemplates/calenderLink.html'));
SSR.compileTemplate('actorItem', Assets.getText('reportTemplates/actorItem.html'));
SSR.compileTemplate('actorItemUnFound', Assets.getText('reportTemplates/actorItemUnFound.html'));
SSR.compileTemplate('oppItem', Assets.getText('reportTemplates/oppItem.html'));
SSR.compileTemplate('oppsInQ', Assets.getText('reportTemplates/oppsInQ.html'));
SSR.compileTemplate('oppAssignedItem', Assets.getText('reportTemplates/oppAssignedItem.html'));
SSR.compileTemplate('createdOpp', Assets.getText('reportTemplates/createdOpp.html'));
SSR.compileTemplate('recentStoryIdea', Assets.getText('reportTemplates/recentStoryIdea.html'));
SSR.compileTemplate('createdScrippet', Assets.getText('reportTemplates/createdScrippet.html'));
SSR.compileTemplate('shareCampaign', Assets.getText('reportTemplates/shareCampaign.html'));


Template.shareCampaign.helpers({
  getActor: function(actorID) {
      return Actors.findOne({_id: actorID});
  }
});
