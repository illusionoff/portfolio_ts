import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { ValidationPipe } from 'src/pipes/validation.pipe';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { MessageDto } from './dto/message.dto';
import { MessageService } from './message.service';

@ApiTags('Messages')
@Controller('message')
export class MessageController {
  constructor(private messageService: MessageService) {}

  @ApiOperation({ summary: 'Add message' })
  @ApiResponse({ status: 201, description: 'Результат отправки сообщения' })
  @UsePipes(ValidationPipe)
  @Post()
  create(@Body() message: MessageDto) {
    return this.messageService.createMessage(message);
  }
}
