import { InstagramScraper } from '../src';

async function main() {
  const scraper = new InstagramScraper();

  try {
    console.log('Fetching profile information...\n');

    const results = await scraper.getPosts('instagram', 5);

    if (results.success && results.profile) {
      const profile = results.profile;

      console.log('=== Profile Information ===');
      console.log(`Username: @${profile.username}`);
      console.log(`Full Name: ${profile.full_name}`);
      console.log(`Biography: ${profile.biography}`);
      console.log(`\nStats:`);
      console.log(`  Followers: ${profile.followers_count.toLocaleString()}`);
      console.log(`  Following: ${profile.following_count.toLocaleString()}`);
      console.log(`  Posts: ${profile.posts_count.toLocaleString()}`);
      console.log(`\nAccount Info:`);
      console.log(`  Verified: ${profile.is_verified ? '✓' : '✗'}`);
      console.log(`  Private: ${profile.is_private ? 'Yes' : 'No'}`);
      console.log(
        `  Category: ${profile.category_name || 'Not specified'}`
      );
      console.log(
        `  Business Account: ${profile.is_business_account ? 'Yes' : 'No'}`
      );
      console.log(
        `  Professional Account: ${profile.is_professional_account ? 'Yes' : 'No'}`
      );

      if (profile.external_url) {
        console.log(`\nExternal URL: ${profile.external_url}`);
      }

      if (profile.bio_links && profile.bio_links.length > 0) {
        console.log('\nBio Links:');
        profile.bio_links.forEach((link, index) => {
          console.log(`  ${index + 1}. ${link.title}: ${link.url}`);
        });
      }

      console.log(`\nProfile Picture (HD): ${profile.profile_pic_url_hd}`);

      if (results.posts) {
        console.log(`\n=== Recent Posts ===`);
        console.log(`Collected ${results.posts.length} posts`);
        results.posts.forEach((post, index) => {
          console.log(
            `\n${index + 1}. ${post.media_type} - ${post.likes} likes, ${post.comments} comments`
          );
          console.log(`   ${post.caption.substring(0, 50)}...`);
        });
      }

      // Save to JSON
      await scraper.saveToJson(results, 'profile-data.json');
      console.log('\n✓ Data saved to profile-data.json');
    } else {
      console.error('Error:', results.error);
    }
  } catch (error) {
    console.error('Critical error:', error);
  }
}

main();
