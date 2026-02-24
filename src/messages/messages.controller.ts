import { Controller, Get, Post } from '@nestjs/common';

@Controller('messages')
export class MessagesController {
    @Get('/get')
    listMessages() {
    }

    @Post()
    createMessage(){}

    @Get('/:id')
    getMessage(){}
}
