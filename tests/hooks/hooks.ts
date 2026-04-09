import { Before, After } from '@cucumber/cucumber';
import { CustomWorld } from '@world/world';
import { safeStringify } from '@utils/stringUtils';

Before({ tags: '@api' },async function (this: CustomWorld) {
  await this.init();
  this.apiLogs = [];
});

After({ tags: '@api' },async function (this: CustomWorld, scenario) {
    if (scenario.result?.status === 'FAILED') {
       
        for (const log of this.apiLogs) {
            this.attach?.(
                `${log.type}:\n${safeStringify(log.data)}`,
                'text/plain'
            );
        }
    }

    await this.apiContext?.dispose();
    this.apiLogs = [];
});