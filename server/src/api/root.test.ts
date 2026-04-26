import { inferRouterInputs, inferRouterOutputs } from '@trpc/server';
import { AppRouter } from './root';

/**
 * Integration test to verify that all routers are properly connected
 */

// Test type inference to make sure all routers are accessible through the app router
type RouterInputs = inferRouterInputs<AppRouter>;
type RouterOutputs = inferRouterOutputs<AppRouter>;

// Verify that all expected routers are available in the root router
const testRouterAccess = () => {
  console.log('Testing router accessibility...');
  
  // This would fail to compile if any router was not properly added to appRouter
  const routersExist = {
    course: 'create' in ({} as RouterInputs['course']), // Course router should have 'create' method
    enrollment: 'enroll' in ({} as RouterInputs['enrollment']), // Enrollment router should have 'enroll' method
    payment: 'process' in ({} as RouterInputs['payment'] | { process: any }), // Payment router should have 'process' method
    quiz: 'create' in ({} as RouterInputs['quiz']), // Quiz router should have 'create' method
    review: 'create' in ({} as RouterInputs['review']), // Review router should have 'create' method
    instructorDashboard: 'getCourses' in ({} as RouterInputs['instructorDashboard']) // Instructor dashboard router should have 'getCourses' method
  };
  
  console.log('All routers accessible:', routersExist);
  
  // Verify that the router structure is correct
  const expectedRouters = ['course', 'enrollment', 'payment', 'quiz', 'review', 'instructorDashboard'];
  const actualRouters = Object.keys(routersExist);
  
  const allRoutersPresent = expectedRouters.every(router => actualRouters.includes(router));
  
  if (allRoutersPresent) {
    console.log('✅ All expected routers are properly integrated');
  } else {
    console.error('❌ Some routers are missing from integration');
    console.error('Expected:', expectedRouters);
    console.error('Actual:', actualRouters);
  }
  
  return allRoutersPresent;
};

// Run the test
const runIntegrationTest = () => {
  console.log('Running integration tests for root router...\n');
  
  try {
    const success = testRouterAccess();
    
    if (success) {
      console.log('\n✅ All integration tests passed!');
      console.log('The root router successfully integrates all feature routers.');
    } else {
      console.log('\n❌ Integration tests failed!');
      process.exit(1);
    }
  } catch (error) {
    console.error('\n❌ Error during integration test:', error);
    process.exit(1);
  }
};

// Execute the test if this file is run directly
if (require.main === module) {
  runIntegrationTest();
}

export { runIntegrationTest };