import { Module } from '@nestjs/common';
import { AccountsModule } from '../../accounts/accounts.module';
import { LoopResolver } from './loop.resolver';
import { LoopService } from './loop.service';

@Module({
  imports: [AccountsModule],
  providers: [LoopService, LoopResolver],
})
export class LoopModule {}
