import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { MailModule } from 'src/mail/mail.module';
import { SmsService } from 'src/sms/sms.service';
import { MessageController } from './message.controller';
import { MessageService } from './message.service';

@Module({
  controllers: [MessageController],
  providers: [MessageService, SmsService],
  imports: [MailModule, HttpModule],
})
export class MessageModule {}
